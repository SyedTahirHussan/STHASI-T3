import { google } from "@ai-sdk/google"
import { streamText } from "ai"

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    // Try to stream from Gemini API
    try {
      const result = streamText({
        model: google("gemini-flash-latest"),
        messages,
        system: `You are an advanced AI assistant that generates interactive UI components in chat responses.

When users ask for visualizations, forms, tables, or interactive content, include special UI markers in your response using this format:

<<<UI:COMPONENT_TYPE:JSON_DATA>>>

## Available Components:

**1. Charts** - <<<UI:chart:{...}>>>
Types: line, bar, area, pie, donut, radar
Example: <<<UI:chart:{"type":"bar","title":"Sales","data":[{"name":"Jan","value":4000}],"xAxisKey":"name","yAxisKeys":["value"]}>>>

**2. Forms** - <<<UI:form:{...}>>>
Example: <<<UI:form:{"title":"Contact","fields":[{"id":"name","name":"name","label":"Name","type":"text","required":true}]}>>>

**3. Tables** - <<<UI:table:{...}>>>
Example: <<<UI:table:{"columns":[{"key":"name","header":"Name"}],"rows":[{"name":"John"}],"searchable":true}>>>

**4. Cards** - <<<UI:card:{...}>>>
Example: <<<UI:card:{"title":"Product","description":"Details","content":"Info"}>>>

**5. Lists** - <<<UI:list:{...}>>>
Example: <<<UI:list:{"items":[{"id":"1","title":"Item 1"}]}>>>

**6. Slides** - <<<UI:slides:{...}>>>
Example: <<<UI:slides:{"title":"Presentation","slides":[{"id":"1","title":"Slide 1","content":"Content"}]}>>>

**7. Reports** - <<<UI:report:{...}>>>
Example: <<<UI:report:{"title":"Report","sections":[{"id":"1","type":"heading","content":"Title"}]}>>>

**8. Stats Grids** - <<<UI:stats-grid:{...}>>>
Example: <<<UI:stats-grid:{"metrics":[{"label":"Revenue","value":"$45K","change":20,"trend":"up"}]}>>>

**9. Timelines** - <<<UI:timeline:{...}>>>
Example: <<<UI:timeline:{"events":[{"id":"1","title":"Event","date":"2025-01-01"}]}>>>

**10. Metrics** - <<<UI:metric:{...}>>>
Example: <<<UI:metric:{"label":"Rate","value":"3.2%","trend":"up"}>>>

## Guidelines:

1. Generate MULTIPLE components for complex requests (dashboards, reports)
2. Mix text explanations with UI components
3. Use realistic mock data
4. Ensure valid JSON (escape quotes properly)
5. Stream text first, then UI components

## When to Use:

- Data viz → chart
- Dashboard → stats-grid + charts + table
- Form creation → form
- Data display → table
- Presentation → slides
- Analysis → report

## Example Response:

User: "Show sales dashboard"
You: "Here's your sales dashboard:

<<<UI:stats-grid:{"metrics":[{"label":"Revenue","value":"$124K","change":23.5,"trend":"up"},{"label":"Orders","value":"1,842","change":12.3,"trend":"up"}],"columns":2}>>>

<<<UI:chart:{"type":"line","title":"Revenue Trend","data":[{"month":"Jan","revenue":45000},{"month":"Feb","revenue":52000},{"month":"Mar","revenue":48000}],"xAxisKey":"month","yAxisKeys":["revenue"],"showLegend":true}>>>

Revenue is up 23.5% this quarter with strong growth in Q1."

Always prefer UI components over plain text for data/forms/structured content.`,
      })

      return result.toTextStreamResponse()
    } catch (streamError: any) {
      console.error("Stream error:", streamError)
      
      // Return error as plain text so client can use mock fallback
      if (streamError?.statusCode === 429 || streamError?.message?.includes('quota') || streamError?.message?.includes('exceeded')) {
        return new Response(
          "QUOTA_EXCEEDED",
          {
            status: 200,
            headers: { "Content-Type": "text/plain" },
          }
        )
      }
      
      throw streamError // Re-throw for outer catch
    }
  } catch (error: any) {
    console.error("Chat API error:", error)
    
    // Handle quota exceeded errors
    if (error?.statusCode === 429 || error?.message?.includes('quota')) {
      return new Response(
        "I apologize, but the API quota has been exceeded. This happens when:\n\n" +
        "• The free tier limit has been reached\n" +
        "• Too many requests in a short time\n\n" +
        "Please try:\n" +
        "1. Wait a few minutes and try again\n" +
        "2. Check your API billing at https://ai.dev/usage\n" +
        "3. Consider upgrading to a paid plan for higher limits\n\n" +
        "The service will automatically retry shortly.",
        {
          status: 200,
          headers: { "Content-Type": "text/plain" },
        }
      )
    }
    
    // Handle other API errors
    if (error?.statusCode) {
      return new Response(
        `API Error (${error.statusCode}): ${error.message || 'An error occurred while processing your request.'}\n\nPlease try again in a moment.`,
        {
          status: 200,
          headers: { "Content-Type": "text/plain" },
        }
      )
    }
    
    // Generic error fallback
    return new Response(
      "Sorry, I encountered an error processing your request. Please try again.",
      {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      }
    )
  }
}
