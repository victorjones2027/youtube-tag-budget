import assert from 'node:assert/strict';
import { tagCost, tagTotal, packTagsToBudget, YOUTUBE_CHAR_LIMIT } from './index.js';

assert.equal(tagCost('excel', false), 5);
assert.equal(tagCost('excel tutorial', false), 16); // 14 + 2 quotes
assert.equal(tagCost('excel tutorial', true), 17);  // 14 + 2 quotes + 1 comma
assert.equal(tagTotal(['excel', 'excel tutorial']), 22);

const packed = packTagsToBudget(['#YouTube, SEO', 'youtube seo', 'davinci resolve'], YOUTUBE_CHAR_LIMIT);
assert.deepEqual(packed.packed, ['YouTube SEO', 'davinci resolve']);
console.log('youtube-tag-budget tests passed.');
