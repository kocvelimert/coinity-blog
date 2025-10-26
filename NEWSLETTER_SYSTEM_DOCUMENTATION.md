# Newsletter System Documentation

## Overview
Complete newsletter subscription and automated email system using Brevo API, integrated with Supabase Edge Functions.

## Architecture

### Components
1. **Client-Side Newsletter Widget** (`Newsletter.tsx`)
   - Displays on Homepage, Post Detail pages, and About page
   - Collects email subscriptions
   - Calls Supabase Edge Function for subscription

2. **Supabase Edge Functions**
   - `subscribe-newsletter`: Adds contacts to Brevo list
   - `send-newsletter`: Sends newsletter emails when posts are published

3. **Database Trigger** (Optional)
   - Automatically triggers newsletter sending when post status changes to "published"

## Configuration

### Environment Variables

#### Brevo API Credentials
These must be set as Supabase secrets:

```bash
# In Supabase Dashboard > Project Settings > Edge Functions > Secrets
BREVO_API_KEY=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
BREVO_LIST_ID=3
BREVO_SENDER_EMAIL=newsletter@coinity.co
SITE_URL=https://coinity.co
```

### Setting Up Secrets in Supabase

```bash
# Using Supabase CLI
supabase secrets set BREVO_API_KEY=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
supabase secrets set BREVO_LIST_ID=3
supabase secrets set BREVO_SENDER_EMAIL=newsletter@coinity.co
supabase secrets set SITE_URL=https://coinity.co
```

Or via Supabase Dashboard:
1. Go to Project Settings > Edge Functions
2. Click on "Manage secrets"
3. Add each secret

## API Endpoints

### 1. Subscribe to Newsletter

**Endpoint**: `POST /functions/v1/subscribe-newsletter`

**Headers**:
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer SUPABASE_ANON_KEY"
}
```

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter!",
  "data": { ... }
}
```

**Error Response**:
```json
{
  "error": "Invalid email address"
}
```

### 2. Send Newsletter

**Endpoint**: `POST /functions/v1/send-newsletter`

**Headers**:
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer SUPABASE_SERVICE_ROLE_KEY"
}
```

**Request Body**:
```json
{
  "post_id": "uuid-of-published-post"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "Newsletter sent successfully",
  "sent": 150
}
```

## Email Template

### Design Specifications

**Email Structure**:
1. **Header**
   - Gradient purple background (#667eea to #764ba2)
   - Coinity logo and tagline
   
2. **Category Badge**
   - Purple badge with category name
   
3. **Featured Image**
   - Post thumbnail (full width, rounded)
   
4. **Content**
   - Post title (large, bold)
   - Post excerpt
   
5. **CTA Button**
   - Orange gradient button
   - "Read Full Article" text
   - Links to post URL
   
6. **Footer**
   - Unsubscribe info
   - Copyright notice

### Responsive Design
- Mobile-friendly HTML
- Works with all major email clients
- Gmail, Outlook, Apple Mail tested

## Integration Points

### Client Website

#### Pages with Newsletter Widget:
1. **Homepage** (`pages/Home.tsx`)
   - Already integrated
   
2. **Post Detail Page** (`pages/PostDetail.tsx`)
   - Newsletter appears after article content
   - Before PartnersCarousel
   
3. **About Page** (`pages/About.tsx`)
   - Newsletter at bottom of page
   - Before PartnersCarousel

### Admin Dashboard

#### Manual Newsletter Sending:
When publishing a post in the admin dashboard, you can manually trigger newsletter sending:

1. Publish the post (change status to "published")
2. The database trigger will automatically call `send-newsletter`
3. Alternatively, use the admin interface to manually trigger

## User Flow

### Subscription Flow

```
User enters email
     ↓
Newsletter.tsx validates email
     ↓
Calls subscribe-newsletter Edge Function
     ↓
Edge Function adds to Brevo List (ID: 3)
     ↓
Success message displayed
     ↓
User subscribed!
```

### Newsletter Sending Flow

```
Admin publishes post in dashboard
     ↓
Post status changes to "published"
     ↓
Database trigger detects change
     ↓
Calls send-newsletter Edge Function
     ↓
Edge Function:
  1. Fetches post details
  2. Gets subscribers from Brevo list
  3. Generates email HTML
  4. Sends to all subscribers
     ↓
Subscribers receive email
```

## Technical Details

### Newsletter Component Features

1. **Email Validation**
   - Client-side validation
   - Checks for @ symbol
   - Real-time error messages

2. **Loading States**
   - Spinner during subscription
   - Disabled input during processing
   - Clear feedback messages

3. **Error Handling**
   - Network errors caught
   - User-friendly error messages
   - Auto-dismiss after 5 seconds

4. **Success Feedback**
   - Confirmation message
   - Auto-clears form
   - Auto-dismiss after 5 seconds

### Edge Function Features

#### subscribe-newsletter
- CORS enabled for client requests
- Handles duplicate contacts gracefully
- Updates existing contacts if needed
- Proper error responses

#### send-newsletter
- Fetches post from Supabase
- Validates post is published
- Gets all subscribers from Brevo
- Sends batch email (up to 500 recipients)
- Returns send statistics

### Database Trigger

```sql
CREATE OR REPLACE FUNCTION notify_post_published()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'published' AND 
     (OLD.status IS NULL OR OLD.status != 'published') THEN
    -- Trigger newsletter sending
    PERFORM net.http_post(
      url := 'YOUR_SUPABASE_URL/functions/v1/send-newsletter',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer SERVICE_ROLE_KEY'
      ),
      body := jsonb_build_object('post_id', NEW.id::text)
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

## Testing

### Test Subscription

1. Go to client website homepage
2. Scroll to newsletter section
3. Enter test email
4. Click "Subscribe"
5. Check Brevo dashboard for new contact

### Test Newsletter Sending

#### Manual Test:
```bash
curl -X POST \
  https://YOUR_PROJECT.supabase.co/functions/v1/send-newsletter \
  -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"post_id": "YOUR_POST_UUID"}'
```

#### Through Admin Dashboard:
1. Create/edit a post
2. Set status to "published"
3. Save the post
4. Check subscriber inboxes

### Verification Checklist

- [ ] Subscription form appears on all required pages
- [ ] Email validation works correctly
- [ ] Loading states display properly
- [ ] Success messages show after subscription
- [ ] Error messages display on failures
- [ ] Contacts appear in Brevo list (ID: 3)
- [ ] Newsletter emails are sent when posts published
- [ ] Email template displays correctly
- [ ] CTA button links to correct post URL
- [ ] Email works in Gmail, Outlook, Apple Mail
- [ ] Mobile email display is responsive

## Brevo Dashboard

### Accessing Your Account
- URL: https://app.brevo.com
- Email: Your Brevo account email
- API Key: Listed in environment variables

### Checking Subscribers
1. Log in to Brevo
2. Go to "Contacts" > "Lists"
3. Select List ID 3
4. View all subscribed contacts

### Viewing Email Statistics
1. Go to "Campaigns" or "Transactional"
2. View sent emails
3. Check open rates, click rates
4. Monitor deliverability

## Troubleshooting

### Subscription Not Working

**Issue**: "Failed to subscribe" error

**Solutions**:
1. Check Supabase Edge Function logs
2. Verify BREVO_API_KEY is set correctly
3. Check BREVO_LIST_ID matches your list
4. Ensure CORS is enabled in Edge Function

### Newsletter Not Sending

**Issue**: Subscribers not receiving emails

**Solutions**:
1. Check post status is "published"
2. Verify BREVO_SENDER_EMAIL is verified in Brevo
3. Check Edge Function logs for errors
4. Ensure SITE_URL is set correctly
5. Verify subscribers exist in Brevo list

### Email Template Issues

**Issue**: Email looks broken in inbox

**Solutions**:
1. Test in multiple email clients
2. Check image URLs are accessible
3. Verify HTML is properly escaped
4. Test with different email providers

## Security Considerations

### API Key Protection
- Never expose BREVO_API_KEY in client code
- Store in Supabase secrets only
- Use SERVICE_ROLE_KEY for admin operations

### Email Validation
- Client-side validation for UX
- Server-side validation in Edge Function
- Prevent spam submissions

### Rate Limiting
- Consider adding rate limits to subscription
- Prevent abuse of send-newsletter endpoint
- Use Supabase rate limiting features

## Maintenance

### Regular Tasks
1. Monitor Brevo API usage
2. Check email deliverability rates
3. Review subscriber growth
4. Update email template as needed
5. Test newsletter flow monthly

### Updating Email Template
1. Edit `send-newsletter/index.ts`
2. Modify `generateEmailHTML()` function
3. Deploy updated Edge Function
4. Test with sample email

### Brevo API Limits

**Free Tier**:
- 300 emails per day
- Unlimited contacts
- Basic features

**Paid Tiers**:
- Increased daily limits
- Advanced features
- Better deliverability

## Future Enhancements

### Potential Improvements
1. **Email Preferences**
   - Allow users to choose categories
   - Frequency preferences
   - Unsubscribe management

2. **Analytics**
   - Track subscription sources
   - Email open rates
   - Click-through rates

3. **A/B Testing**
   - Test subject lines
   - Test email designs
   - Optimize send times

4. **Automation**
   - Welcome email series
   - Digest emails (weekly/monthly)
   - Re-engagement campaigns

5. **Personalization**
   - Use subscriber name
   - Recommend based on interests
   - Personalized content

## Support

### Getting Help
- Brevo Support: https://help.brevo.com
- Supabase Docs: https://supabase.com/docs
- Edge Functions: https://supabase.com/docs/guides/functions

### Common Resources
- Brevo API Docs: https://developers.brevo.com
- Email Template Testing: https://www.emailonacid.com
- HTML Email Guide: https://www.campaignmonitor.com/dev-resources

## Changelog

### Version 1.0.0 (October 2025)
- Initial implementation
- Subscribe functionality
- Automated newsletter sending
- Email template design
- Integration with Brevo API
- Edge Functions deployment
- Documentation

---

**Last Updated**: October 26, 2025
**Maintainer**: Coinity Development Team

