# Ghost CMS Content Guidelines for IndicQuotes

## Quote Post Structure

Each quote should be created as a **Ghost Post** with the following structure:

### Required Fields

#### 1. Title
- Short, descriptive title for the quote
- Can be in English or the quote's native language
- Example: "Success Quote - Telugu" or "విజయం గురించి"

#### 2. Content (HTML)
- The actual quote text in its native language
- Keep it simple, use paragraph tags
- Example:
```html
<p>విజయం అంతిమం కాదు, ఓటమి ఫేటల్ కాదు. కొనసాగించాలనే ధైర్యమే ముఖ్యం.</p>
```

#### 3. Feature Image
- **This is the main quote image that displays in the app**
- Recommended size: 800x800 to 800x1200 (portrait or square)
- High quality, clear text
- Proper contrast for readability
- Upload via Ghost's image uploader

#### 4. Tags
Add at least 2 tags:
- **Language tag** (required): Telugu, Hindi, Tamil, etc.
- **Category tag** (required): Motivation, Life, Love, etc.
- **Optional**: Emotion tags, occasion tags

#### 5. Author
- Assign to the appropriate creator/author
- Create author profiles in Ghost for each creator

### Optional Fields

#### Excerpt
- Brief description or English translation
- Example: "Winston Churchill quote about perseverance"

#### Custom Excerpt
- Can be used for additional metadata
- Search keywords, alternative translations

## Tag Taxonomy

### Language Tags (Primary)
- `Telugu` - తెలుగు quotes
- `Hindi` - हिंदी quotes
- `Tamil` - தமிழ் quotes
- `Kannada` - ಕನ್ನಡ quotes
- `Malayalam` - മലയാളം quotes
- `Bengali` - বাংলা quotes
- `English` - English quotes

### Category Tags
- `Motivation` - Inspirational, motivational quotes
- `Life` - Life wisdom, philosophy
- `Love` - Love, relationships, family
- `Nature` - Nature, environment, peace
- `Success` - Achievement, goals, ambition
- `Wisdom` - General wisdom, proverbs
- `Peace` - Tranquility, meditation, mindfulness
- `Courage` - Bravery, strength, resilience
- `Gratitude` - Thankfulness, appreciation

### Emotion Tags (Optional)
- `Joy` - Happy, uplifting quotes
- `Hope` - Hopeful, optimistic
- `Peace` - Calming, peaceful
- `Gratitude` - Thankful, appreciative
- `Courage` - Brave, strong
- `Reflection` - Thoughtful, introspective

### Occasion Tags (Optional)
- `Birthday` - Birthday wishes
- `Wedding` - Marriage, wedding quotes
- `Festival` - Festival greetings
- `NewYear` - New year messages
- `Graduation` - Achievement, milestone

## Image Guidelines

### Quality Standards
- **Minimum resolution**: 800x800 pixels
- **Recommended**: 1080x1080 or 1080x1350
- **Format**: JPG or PNG
- **File size**: Under 500KB (optimize for web)

### Design Principles
- Clear, readable text
- Good contrast between text and background
- Culturally appropriate imagery
- Professional, aesthetic design
- Consistent branding (if applicable)

### Text on Images
- Use appropriate fonts for each language
- Telugu: Noto Sans Telugu, Potti Sreeramulu
- Hindi: Noto Sans Devanagari, Mangal
- Tamil: Noto Sans Tamil, Lohit Tamil
- Ensure proper Unicode rendering

## Author/Creator Profiles

### Setting Up Authors
1. Go to **Settings → Staff**
2. Click **Invite people**
3. Add creator details:
   - Name
   - Email
   - Role (Author or Contributor)
   - Bio
   - Profile image
   - Social links

### Author Roles
- **Owner**: Full admin access (you)
- **Administrator**: Can manage all content and settings
- **Editor**: Can publish and edit all posts
- **Author**: Can create and publish their own posts
- **Contributor**: Can create drafts, needs approval to publish

## Publishing Workflow

### For Company-Curated Content
1. Create post as **Draft**
2. Add all required fields
3. Preview the post
4. **Publish** when ready

### For Future Creator Submissions
1. Creator creates post as **Draft**
2. Editor reviews for quality
3. Editor adds/corrects tags if needed
4. Editor **Publishes** approved content

## Content Quality Checklist

Before publishing, verify:
- [ ] Feature image is high quality and displays correctly
- [ ] Quote text is accurate and properly formatted
- [ ] Language tag is correct
- [ ] At least one category tag is added
- [ ] Author is assigned correctly
- [ ] No spelling or grammar errors
- [ ] Image text matches the content text
- [ ] Culturally appropriate and respectful

## Bulk Import

For bulk importing quotes, you can:
1. Use Ghost's **Import** feature (Settings → Labs → Import content)
2. Prepare a JSON file in Ghost's format
3. Import via Ghost Admin API (for large datasets)

### Sample Ghost Import JSON Structure
```json
{
  "db": [{
    "meta": {
      "exported_on": 1234567890,
      "version": "5.0.0"
    },
    "data": {
      "posts": [
        {
          "title": "Quote Title",
          "html": "<p>Quote text here</p>",
          "feature_image": "images/quote1.jpg",
          "tags": ["Telugu", "Motivation"],
          "status": "published"
        }
      ]
    }
  }]
}
```

## Tips for Success

1. **Consistency**: Use consistent tagging across all quotes
2. **Quality over Quantity**: Focus on high-quality, meaningful quotes
3. **Attribution**: Always credit original authors when known
4. **Diversity**: Include quotes from various sources and perspectives
5. **Testing**: Preview quotes in the app before publishing
6. **Backup**: Regularly backup your Ghost content folder

## Need Help?

- Ghost Documentation: https://ghost.org/docs/
- Ghost API Reference: https://ghost.org/docs/content-api/
- Community Forum: https://forum.ghost.org/
