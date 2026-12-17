# youtube-tag-budget

Zero-dependency JavaScript utility that calculates the **exact YouTube Studio 500-character tag budget**, including YouTube's hidden `+2` character quoting rule for multi-word tags.

Used in production by **[TagPulse — Free YouTube Tag Generator](https://youtube-tag-generator.com/)** and the interactive **[YouTube Tag Character Counter](https://youtube-tag-generator.com/youtube-tag-counter/)**.

## Why `tags.join(',').length` is inaccurate

YouTube Studio wraps every tag that contains whitespace in double quotes (`"..."`) when counting toward the 500-character limit. A list of 15 multi-word tags measuring 475 visible characters actually consumes **505 characters** in YouTube Studio and gets rejected.

## Usage

```js
import { tagTotal, packTagsToBudget, YOUTUBE_CHAR_LIMIT } from './index.js';

const tags = [
  'davinci resolve 20 tutorial',
  'how to edit youtube videos faster',
  'video editing',
];

console.log(tagTotal(tags)); // 82 (includes +2 per multi-word tag and commas)

const { packed, overflow, totalChars } = packTagsToBudget(tags, YOUTUBE_CHAR_LIMIT);
```

## Related Free Creator Tools

- [AI YouTube Tag Generator](https://youtube-tag-generator.com/) — Generate relevance-scored tags packed inside YouTube's 500-character limit.
- [YouTube Tag Extractor](https://youtube-tag-generator.com/youtube-tag-extractor/) — Inspect public tags on any YouTube video without a browser extension.
- [YouTube Tag Character Counter](https://youtube-tag-generator.com/youtube-tag-counter/) — Live browser checker using this exact formula.
- [YouTube Tag Formatter](https://youtube-tag-generator.com/youtube-tag-formatter/) — Strip `#`, deduplicate, and format tags for YouTube Studio.

## License

MIT
