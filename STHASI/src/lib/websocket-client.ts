/**
 * WebSocket Client for Real-time Collaboration
 * 
 * Handles real-time events for:
 * - Project updates
 * - Task changes (create, update, move, delete)
 * - Comments and reactions
 * - Team member presence
 * - Notifications
 */

type WebSocketEvent = 
  | 'project:updated'
  | 'project:deleted'
  | 'task:created'
  | 'task:updated'
  | 'task:moved'
  | 'task:deleted'
  | 'comment:added'
  | 'comment:updated'
  | 'comment:deleted'
  | 'reaction:added'
  | 'member:joined'
  | 'member:left'
  | 'user:online'
  | 'user:offline'
  | 'cursor:move'
  | 'presence:update';

type EventHandler = (data: any) => void;

interface WebSocketMessage {
  event: WebSocketEvent;
  data: any;
  timestamp: number;
  userId?: string;
}

class WebSocketClient {
  private ws: WebSocket | null = null;
  private listeners: Map<WebSocketEvent, Set<EventHandler>> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private url: string;
  private isConnecting = false;

  constructor(url?: string) {
    // Use environment variable or default to localhost in development
    this.url = url || process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';
  }

  /**
   * Connect to WebSocket server
   */
  connect(userId?: string): Promise<void> {
    if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
      return Promise.resolve();
    }

    this.isConnecting = true;

    return new Promise((resolve, reject) => {
      try {
        const wsUrl = userId ? `${this.url}?userId=${userId}` : this.url;
        this.ws = new WebSocket(wsUrl);

        this.ws.onopen = () => {
          console.log('[WebSocket] Connected');
          this.isConnecting = false;
          this.reconnectAttempts = 0;
          this.startHeartbeat();
          resolve();
        };

        this.ws.onmessage = (event) => {
          this.handleMessage(event);
        };

        this.ws.onerror = (error) => {
          console.error('[WebSocket] Error:', error);
          this.isConnecting = false;
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('[WebSocket] Disconnected');
          this.isConnecting = false;
          this.stopHeartbeat();
          this.attemptReconnect();
        };
      } catch (error) {
        this.isConnecting = false;
        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.stopHeartbeat();
    this.reconnectAttempts = 0;
  }

  /**
   * Subscribe to an event
   */
  on(event: WebSocketEvent, handler: EventHandler): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      this.off(event, handler);
    };
  }

  /**
   * Unsubscribe from an event
   */
  off(event: WebSocketEvent, handler: EventHandler): void {
    const handlers = this.listeners.get(event);
    if (handlers) {
      handlers.delete(handler);
    }
  }

  /**
   * Send a message to the server
   */
  send(event: WebSocketEvent, data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const message: WebSocketMessage = {
        event,
        data,
        timestamp: Date.now(),
      };
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('[WebSocket] Cannot send message - not connected');
    }
  }

  /**
   * Emit a project update event
   */
  emitProjectUpdate(projectId: string, updates: any): void {
    this.send('project:updated', { projectId, updates });
  }

  /**
   * Emit a task creation event
   */
  emitTaskCreated(task: any): void {
    this.send('task:created', { task });
  }

  /**
   * Emit a task update event
   */
  emitTaskUpdated(taskId: string, updates: any): void {
    this.send('task:updated', { taskId, updates });
  }

  /**
   * Emit a task move event (kanban)
   */
  emitTaskMoved(taskId: string, fromStatus: string, toStatus: string): void {
    this.send('task:moved', { taskId, fromStatus, toStatus });
  }

  /**
   * Emit a comment event
   */
  emitCommentAdded(comment: any): void {
    this.send('comment:added', { comment });
  }

  /**
   * Emit presence update (user viewing a project/task)
   */
  emitPresenceUpdate(location: { projectId?: string; taskId?: string }): void {
    this.send('presence:update', { location });
  }

  /**
   * Emit cursor position (for collaborative editing)
   */
  emitCursorMove(cursorPosition: { x: number; y: number; elementId?: string }): void {
    this.send('cursor:move', { cursorPosition });
  }

  /**
   * Get connection status
   */
  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  /**
   * Handle incoming messages
   */
  private handleMessage(event: MessageEvent): void {
    try {
      const message: WebSocketMessage = JSON.parse(event.data);
      
      // Special handling for heartbeat
      if (message.event === 'presence:update' && message.data === 'pong') {
        return;
      }

      // Emit to all listeners for this event
      const handlers = this.listeners.get(message.event);
      if (handlers) {
        handlers.forEach(handler => {
          try {
            handler(message.data);
          } catch (error) {
            console.error(`[WebSocket] Error in handler for ${message.event}:`, error);
          }
        });
      }
    } catch (error) {
      console.error('[WebSocket] Failed to parse message:', error);
    }
  }

  /**
   * Attempt to reconnect
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('[WebSocket] Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    console.log(`[WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`);

    setTimeout(() => {
      this.connect();
    }, delay);
  }

  /**
   * Start heartbeat to keep connection alive
   */
  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected()) {
        this.send('presence:update', 'ping');
      }
    }, 30000); // Every 30 seconds
  }

  /**
   * Stop heartbeat
   */
  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }
}

// Export singleton instance
export const wsClient = new WebSocketClient();

// Export type for use in components
export type { WebSocketEvent, EventHandler };
