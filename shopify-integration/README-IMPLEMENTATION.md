# Ring Quiz Shopify Integration Guide

This guide will help you implement the Ring Match quiz into your Shopify store with full email capture, Klaviyo integration, and product recommendations.

## 📁 Files Overview

### 1. `templates/page.ring-quiz.liquid`
- Main quiz page template
- Creates the interactive quiz experience
- Handles email collection as final step
- Uses JavaScript for quiz logic and progression

### 2. `templates/page.ring-results.liquid`  
- Results display page
- Shows personalized ring recommendation
- Displays recommended Shopify products
- Includes appointment booking CTA

### 3. `snippets/ring-quiz-webhook.liquid`
- Backend processing logic
- Handles customer creation in Shopify
- Manages Klaviyo integration
- Calculates ring recommendations

### 4. `assets/ring-quiz-api.js`
- JavaScript API for Shopify integration
- Handles product search and recommendations
- Manages local storage for quiz results
- Klaviyo tracking implementation

## 🚀 Implementation Steps

### Step 1: Create Quiz Pages

1. **In your Shopify admin:**
   - Go to Online Store → Pages
   - Create new page: "Ring Personality Quiz"
   - Set handle to `ring-quiz`
   - Choose template: `page.ring-quiz`

2. **Create results page:**
   - Create new page: "Ring Quiz Results"
   - Set handle to `ring-results` 
   - Choose template: `page.ring-results`

### Step 2: Add Template Files

1. **Copy the template files to your theme:**
   ```
   /templates/page.ring-quiz.liquid
   /templates/page.ring-results.liquid
   /snippets/ring-quiz-webhook.liquid
   /assets/ring-quiz-api.js
   ```

2. **In your theme editor, upload:**
   - Both template files to the `templates` folder
   - Webhook snippet to the `snippets` folder
   - JavaScript file to the `assets` folder

### Step 3: Configure Theme Settings

Add these settings to your `settings_schema.json`:

```json
{
  "name": "Ring Quiz Settings",
  "settings": [
    {
      "type": "text",
      "id": "klaviyo_public_key",
      "label": "Klaviyo Public API Key",
      "info": "Your Klaviyo public API key for tracking quiz completions"
    },
    {
      "type": "url",
      "id": "showroom_booking_link", 
      "label": "Showroom Booking URL",
      "default": "/pages/book-appointment",
      "info": "Link to your appointment booking page"
    },
    {
      "type": "text",
      "id": "shopify_admin_token",
      "label": "Shopify Admin API Token",
      "info": "Private app token for customer creation (optional)"
    }
  ]
}
```

### Step 4: Product Tagging Strategy

**Tag your engagement ring products with:**

#### Style Tags:
- `solitaire` - for classic solitaire rings
- `halo` - for halo setting rings  
- `vintage` - for vintage/art deco styles
- `three-stone` - for three stone rings
- `modern` - for contemporary designs

#### Metal Tags:
- `white-gold` - white gold rings
- `yellow-gold` - yellow gold rings
- `rose-gold` - rose gold rings
- `platinum` - platinum rings

#### Stone Tags:
- `diamond` - diamond center stones
- `sapphire` - sapphire center stones
- `emerald` - emerald center stones
- `morganite` - morganite center stones

### Step 5: Set Up Klaviyo Integration

1. **Get your Klaviyo Public API Key:**
   - Login to Klaviyo
   - Go to Settings → API Keys
   - Copy your Public API Key (6-character code)

2. **Add to theme settings:**
   - Paste the key in your theme customizer under Ring Quiz Settings

3. **Create Klaviyo Segment:**
   - Create segment for "Ring Quiz Completed" events
   - Use for targeted email campaigns

### Step 6: Email Template Setup

The system sends results via email. You can:

#### Option A: Use Shopify Email
1. Create email template in Shopify Email
2. Trigger from customer creation webhook
3. Include quiz results in template

#### Option B: Use Klaviyo Email
1. Create email flow triggered by "Ring Quiz Completed" event
2. Use customer properties to personalize content
3. Include link back to results page

### Step 7: Add Ring Images

Add these images to your `assets` folder:
- `ring-solitaire.jpg` - Classic solitaire ring image
- `ring-halo.jpg` - Halo setting ring image  
- `ring-vintage.jpg` - Vintage/art deco ring image
- `ring-three-stone.jpg` - Three stone ring image
- `ring-placeholder.jpg` - Fallback placeholder image

### Step 8: Navigation Setup

Add quiz link to your navigation:
1. **Main Menu:** Link to `/pages/ring-quiz`
2. **Footer:** Add "Find Your Ring" link
3. **Product Pages:** Add "Not sure? Take our quiz" CTA

## 🎯 Customer Journey Flow

1. **Customer takes quiz** (`/pages/ring-quiz`)
2. **Enters email** (required to see results)
3. **Quiz processes** (creates customer, sends to Klaviyo)
4. **Results displayed** (`/pages/ring-results`)
5. **Email sent** with results summary
6. **Product recommendations** shown from your inventory
7. **Appointment booking** CTA to showroom

## 📧 Email Integration Details

### Shopify Customer Creation
- Creates customer account automatically
- Tags customer with quiz results
- Adds note with recommendation details
- Opt-in to marketing communications

### Klaviyo Event Tracking
- Event: "Ring Quiz Completed"
- Properties: Quiz answers, recommendation details
- Customer Properties: Ring preferences, personality type
- Use for segmentation and email flows

## 🛍️ Product Recommendation Logic

The system searches your products using:
1. **Style tags** (solitaire, halo, vintage, etc.)
2. **Metal tags** (white-gold, yellow-gold, etc.)
3. **Stone tags** (diamond, sapphire, etc.)

Products matching multiple tags will rank higher in recommendations.

## 📱 Mobile Optimization

The quiz is fully responsive and includes:
- Touch-friendly interface
- Optimized layouts for mobile
- Fast loading on slow connections
- Progressive web app features

## 🧪 Testing Checklist

Before going live, test:
- [ ] Quiz progression works smoothly
- [ ] Email validation and submission
- [ ] Results display correctly
- [ ] Product recommendations appear
- [ ] Klaviyo events are tracked
- [ ] Mobile experience is smooth
- [ ] Email delivery works
- [ ] Appointment booking link works

## 🔧 Customization Options

### Visual Customization
- Modify CSS in template files
- Change color scheme to match brand
- Update typography and spacing
- Add your brand elements

### Quiz Customization  
- Add/modify questions in JavaScript
- Adjust recommendation logic
- Change personality profiles
- Update product matching criteria

### Integration Customization
- Add additional email service providers
- Integrate with other marketing tools
- Add analytics tracking
- Customize customer data collection

## 🚨 Important Notes

1. **Privacy Compliance**: Ensure GDPR/CCPA compliance for email collection
2. **Performance**: Quiz uses localStorage - consider database for high traffic
3. **Security**: Never expose admin API tokens in frontend code
4. **Testing**: Always test in development environment first
5. **Backup**: Backup your theme before implementing

## 📞 Support

For implementation questions:
1. Check Shopify documentation for liquid syntax
2. Test in a development theme first
3. Use browser dev tools to debug JavaScript issues
4. Verify API keys are correctly configured

## 🎉 Go Live

Once everything is tested and working:
1. Activate the quiz on your live theme
2. Add navigation links
3. Announce to customers via email/social media
4. Monitor analytics and optimize based on usage

Your Ring Match quiz is now ready to help customers find their perfect engagement ring! 💍