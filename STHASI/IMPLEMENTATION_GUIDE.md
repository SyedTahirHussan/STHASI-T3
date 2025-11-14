# Message Actions Implementation Guide

## Overview
This implementation adds three key features to the chat interface while maintaining compatibility with the existing version system:

1. **Copy Message** - Copy individual message content to clipboard
2. **Branch Conversation** - Create alternative conversation paths from any message
3. **Regenerate Response** - Generate new AI responses with different models

## Key Concepts

### Versions vs. Branches

**Versions** (Existing Feature):
- Different edits/variations of the SAME message
- Like editing text - creates alternative versions of a single message
- Navigated with left/right arrows
- Examples: "Original", "Edit 1", "Edit 2"

**Branches** (New Feature):
- Alternative conversation PATHS from a specific point
- Creates a new conversation timeline
- Preserves all messages up to the branch point
- Can use different AI models for the branched conversation

### Architecture

```
ChatMessage
├── key (unique identifier)
├── from (user | assistant)
├── versions[] (multiple content variations)
│   ├── id
│   ├── content
│   ├── createdAt
│   └── modelUsed
├── sources (optional)
├── reasoning (optional)
└── tools (optional)

ConversationBranch
├── id
├── name
├── createdAt
├── branchedFromMessageKey (where the branch originated)
└── messages[] (conversation up to branch point)
```

## Features Implementation

### 1. Copy Message
**Location**: Message actions toolbar (appears on hover)
**How it works**:
- Clicking copy icon copies the current version's content
- Shows checkmark feedback for 2 seconds
- Works for both user and AI messages

**Code Flow**:
```
User clicks Copy → handleCopy() → navigator.clipboard.writeText()
                                 → Show check icon (2s)
```

### 2. Branch Conversation
**Location**: Message actions toolbar with dropdown menu
**How it works**:
- Click branch icon to see model selection dropdown
- Select a model (or use current model)
- Creates new branch with messages up to that point
- Switches to the new branch
- Can continue conversation in branched timeline

**Use Cases**:
- "What if I asked differently?" - Try alternative approaches
- "Let's explore with a different model" - See how different AI models respond
- "I want to go back and try something else" - Non-destructive exploration

**Code Flow**:
```
User clicks Branch + Model → handleBranch()
                           → Create ConversationBranch
                           → Copy messages up to branch point
                           → Switch to new branch
                           → Update selected model (if different)
```

### 3. Regenerate Response
**Location**: Message actions toolbar (AI messages only)
**How it works**:
- Only available for assistant messages
- Click regenerate icon to see model selection
- Generates a NEW VERSION of the response
- Adds to the versions array (compatible with existing version system)
- Auto-switches to show the new version

**Relationship with Versions**:
- Regenerate creates a new version
- Version navigation still works (left/right arrows)
- Each regenerated response is tracked with:
  - Timestamp (createdAt)
  - Model used (modelUsed)
- Can regenerate multiple times with different models

**Code Flow**:
```
User clicks Regenerate + Model → handleRegenerate()
                               → Add new version to message.versions[]
                               → Update version index to show new version
                               → Stream response with selected model
```

## UI/UX Design

### Message Actions Toolbar
```
[Copy] [Branch ▼] [Regenerate ▼]
  ↓       ↓            ↓
 Icon   Dropdown    Dropdown
        (Models)    (Models)
```

**Visibility**:
- Hidden by default
- Appears on message hover (group-hover)
- Smooth opacity transition
- Located below message bubble, above version navigation

**Dropdown Menus**:
- Show available AI models
- Icon + Model name format
- Click to execute action with selected model

### Layout Order (Top to Bottom)
1. Avatar
2. Reasoning Display (if present)
3. Tools Display (if present)
4. Sources Display (if present)
5. **Message Bubble**
6. **Message Actions** (new)
7. Version Navigation (existing)

## Integration with Existing Features

### Version System
- **Fully Compatible**: Regenerate adds to versions array
- Version navigation continues to work
- New versions show "Edit X" label
- Can navigate between original and regenerated versions

### Model Selection
- Uses the same model list as the main model selector
- Model selection in dropdowns updates the active model
- Each version tracks which model generated it

### Streaming
- Regenerated responses use existing streaming logic
- Same typing animation effect
- Status indicators work as before

## Data Structures

### Updated MessageVersion Type
```typescript
type MessageVersion = {
  id: string;
  content: string;
  createdAt?: number;        // NEW: Track when created
  modelUsed?: string;        // NEW: Track which model
}
```

### New ConversationBranch Type
```typescript
type ConversationBranch = {
  id: string;
  name: string;
  createdAt: number;
  branchedFromMessageKey: string;
  messages: ChatMessage[];
}
```

## State Management

### New State Variables in page.tsx
```typescript
const [branches, setBranches] = useState<ConversationBranch[]>([])
const [currentBranchId, setCurrentBranchId] = useState<string | null>(null)
const [messageVersionIndices, setMessageVersionIndices] = useState<Record<string, number>>({})
```

### Event Handlers
- `handleCopy(content: string)` - Copy to clipboard
- `handleBranch(messageKey: string, model?: string)` - Create branch
- `handleRegenerate(messageKey: string, model?: string)` - Generate new version

## Available Models
Currently configured models:
1. Gemini 2.5 Flash (default)
2. GPT-4o
3. Claude 3.5 Sonnet
4. Llama 3.2

*Note: In production, these would make actual API calls. Currently using mock responses.*

## Future Enhancements

### Possible Additions:
1. **Branch History Viewer** - Visual tree of all branches
2. **Branch Comparison** - Side-by-side view of different branches
3. **Merge Branches** - Combine insights from multiple branches
4. **Export Branch** - Save specific conversation paths
5. **Version Annotations** - Add notes to specific versions
6. **Model Performance Stats** - Track which models perform best

### Sidebar Integration:
- Show branch list in sidebar
- Quick switch between branches
- Visual indicators for current branch
- Branch metadata (model, timestamp, etc.)

## Testing Checklist

- [ ] Copy button copies correct content
- [ ] Copy feedback shows checkmark
- [ ] Branch creates new conversation path
- [ ] Branch preserves messages up to branch point
- [ ] Branch switches active model if selected
- [ ] Regenerate creates new version
- [ ] Regenerate adds to versions array
- [ ] Version navigation works with regenerated content
- [ ] Dropdowns show all available models
- [ ] Actions only appear on hover
- [ ] Regenerate only shows for AI messages
- [ ] Multiple regenerations create multiple versions
- [ ] Streaming works for regenerated responses

## Notes

- **Non-Breaking**: All changes are additive, existing features still work
- **Backward Compatible**: Old message format still supported
- **Type-Safe**: Full TypeScript type coverage
- **Accessible**: Proper ARIA labels and keyboard navigation
- **Performant**: Actions rendered only when needed (group-hover)
