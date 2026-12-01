import { LanguageCode } from "./config";
import { BATCH7_SOCIAL_TEXT_PART1 } from "./batch7-social-text/batch7-social-text-part1";
import { BATCH7_SOCIAL_TEXT_PART2 } from "./batch7-social-text/batch7-social-text-part2";
import { BATCH7_SOCIAL_TEXT_PART3 } from "./batch7-social-text/batch7-social-text-part3";
import { BATCH7_SOCIAL_TEXT_PART4 } from "./batch7-social-text/batch7-social-text-part4";

export interface Batch7SocialTextUiTranslations {
  // Common
  copy: string;
  copied: string;
  clear: string;
  reset: string;
  download: string;
  downloadPng: string;
  downloadSvg: string;
  print: string;
  loadSample: string;
  preview: string;
  settings: string;
  options: string;
  result: string;
  success: string;
  error: string;
  characters: string;
  words: string;
  lines: string;
  close: string;

  // 1. MetaTagAnalyzer
  metaTagAnalyzerTitle: string;
  metaTagAnalyzerDesc: string;
  metaAnalyzerInputLabel: string;
  metaAnalyzerInputPlaceholder: string;
  metaAnalyzerBtnAnalyze: string;
  metaAnalyzerBtnSample: string;
  metaAnalyzerScoreTitle: string;
  metaAnalyzerTagsFound: string;
  metaAnalyzerCriticalIssues: string;
  metaAnalyzerWarnings: string;
  metaAnalyzerTabOverview: string;
  metaAnalyzerTabSocial: string;
  metaAnalyzerTabTechnical: string;
  metaAnalyzerTabRaw: string;
  metaAnalyzerTitleCheck: string;
  metaAnalyzerTitleDesc: string;
  metaAnalyzerDescCheck: string;
  metaAnalyzerDescDesc: string;
  metaAnalyzerKeywordsCheck: string;
  metaAnalyzerRobotsCheck: string;
  metaAnalyzerCanonicalCheck: string;
  metaAnalyzerViewportCheck: string;
  metaAnalyzerOgTitle: string;
  metaAnalyzerOgDesc: string;
  metaAnalyzerOgImage: string;
  metaAnalyzerOgUrl: string;
  metaAnalyzerTwitterCard: string;
  metaAnalyzerTwitterCreator: string;
  metaAnalyzerMissingTag: string;
  metaAnalyzerGoodTag: string;
  metaAnalyzerWarningTag: string;

  // 2. OpenGraphPreview
  ogPreviewTitle: string;
  ogPreviewDesc: string;
  ogPageUrl: string;
  ogMetaTitle: string;
  ogMetaDesc: string;
  ogImageUrl: string;
  ogSiteName: string;
  ogTwitterUser: string;
  ogUploadImage: string;
  ogTabGoogle: string;
  ogTabFacebook: string;
  ogTabTwitter: string;
  ogTabLinkedin: string;
  ogTabCode: string;
  ogCopyCode: string;
  ogSponsored: string;
  ogLike: string;
  ogComment: string;
  ogShare: string;
  ogSend: string;

  // 3. FindAndReplace
  findReplaceTitle: string;
  findReplaceDesc: string;
  findReplaceSourceLabel: string;
  findReplaceSourcePlaceholder: string;
  findReplaceFindLabel: string;
  findReplaceFindPlaceholder: string;
  findReplaceWithLabel: string;
  findReplaceWithPlaceholder: string;
  findReplaceMatchCase: string;
  findReplaceCountMatches: string;
  findReplaceNoMatches: string;
  findReplaceBtnReplace: string;
  findReplaceStatsChar: string;
  findReplaceStatsWords: string;

  // 4. InstagramFontGenerator
  instaFontTitle: string;
  instaFontDesc: string;
  instaFontInputLabel: string;
  instaFontInputPlaceholder: string;
  instaFontCursive: string;
  instaFontCursiveLight: string;
  instaFontGothic: string;
  instaFontGothicBold: string;
  instaFontDoubleStruck: string;
  instaFontSansBold: string;
  instaFontSansItalic: string;
  instaFontSerifBoldItalic: string;
  instaFontMonospace: string;
  instaFontBubble: string;
  instaFontSquares: string;
  instaFontInverted: string;
  instaFontStrikethrough: string;
  instaFontUnderline: string;
  instaFontBioPreview: string;
  instaFontFollowers: string;
  instaFontFollowing: string;
  instaFontPosts: string;

  // 5. KeywordDensity
  keywordDensityTitle: string;
  keywordDensityDesc: string;
  keywordDensityGuidance: string;
  keywordDensityInputLabel: string;
  keywordDensityInputPlaceholder: string;
  keywordDensityFilterStopWords: string;
  keywordDensitySingleWords: string;
  keywordDensityTwoWords: string;
  keywordDensityThreeWords: string;
  keywordDensitySearchPlaceholder: string;
  keywordDensityColKeyword: string;
  keywordDensityColCount: string;
  keywordDensityColDensity: string;
  keywordDensityTotalWords: string;
  keywordDensityUniqueWords: string;
  keywordDensityCharsWithSpaces: string;
  keywordDensityCharsNoSpaces: string;
  keywordDensityReadingTime: string;
  keywordDensitySentences: string;
  keywordDensityOptimal: string;
  keywordDensityLow: string;
  keywordDensityHigh: string;

  // 6. MorseCodeTranslator
  morseTitle: string;
  morseDesc: string;
  morseDirectionTextToMorse: string;
  morseDirectionMorseToText: string;
  morseInputTextLabel: string;
  morseInputMorseLabel: string;
  morsePlaceholderText: string;
  morsePlaceholderMorse: string;
  morseOutputLabel: string;
  morsePlaySound: string;
  morseStopSound: string;
  morseCheatSheet: string;

  // 7. TextLineCounter
  lineCounterTitle: string;
  lineCounterDesc: string;
  lineCounterInputLabel: string;
  lineCounterInputPlaceholder: string;
  lineCounterStatsLines: string;
  lineCounterStatsNonEmpty: string;
  lineCounterStatsWords: string;
  lineCounterStatsChars: string;
  lineCounterStatsParagraphs: string;
  lineCounterStatsAvgLine: string;
  lineCounterOperations: string;
  lineCounterAddNumbers: string;
  lineCounterPrefixSuffix: string;
  lineCounterPrefixPlaceholder: string;
  lineCounterSuffixPlaceholder: string;
  lineCounterTrim: string;
  lineCounterRemoveEmpty: string;
  lineCounterRemoveDuplicates: string;
  lineCounterSortAZ: string;
  lineCounterSortZA: string;
  lineCounterReverse: string;
  lineCounterSampleShopping: string;
  lineCounterSampleCode: string;
  lineCounterSampleContacts: string;

  // 8. TextToSlugGenerator
  slugGenTitle: string;
  slugGenDesc: string;
  slugGenInputLabel: string;
  slugGenInputPlaceholder: string;
  slugGenTabSingle: string;
  slugGenTabBulk: string;
  slugGenSeparator: string;
  slugGenHyphen: string;
  slugGenUnderscore: string;
  slugGenDot: string;
  slugGenCasing: string;
  slugGenLowercase: string;
  slugGenUppercase: string;
  slugGenPreserve: string;
  slugGenRemoveStopWords: string;
  slugGenStripNumbers: string;
  slugGenTrimDuplicates: string;
  slugGenUrlPreview: string;
  slugGenDomain: string;
  slugGenPrefix: string;
  slugGenBulkPlaceholder: string;
  slugGenBulkExport: string;
  slugGenHistory: string;
  slugGenClearHistory: string;

  // 9. TweetMaker
  tweetMakerTitle: string;
  tweetMakerDesc: string;
  tweetSettings: string;
  tweetDisplayName: string;
  tweetUsername: string;
  tweetVerified: string;
  tweetVerifiedNone: string;
  tweetVerifiedBlue: string;
  tweetVerifiedGold: string;
  tweetVerifiedGrey: string;
  tweetContent: string;
  tweetContentPlaceholder: string;
  tweetDateTime: string;
  tweetTheme: string;
  tweetThemeLight: string;
  tweetThemeDim: string;
  tweetThemeDark: string;
  tweetAvatar: string;
  tweetAvatarUpload: string;
  tweetAvatarRemove: string;
  tweetMetrics: string;
  tweetReplies: string;
  tweetReposts: string;
  tweetLikes: string;
  tweetBookmarks: string;
  tweetViews: string;

  // 10. UtmBuilder
  utmBuilderTitle: string;
  utmBuilderDesc: string;
  utmWebsiteUrl: string;
  utmSource: string;
  utmSourceHelp: string;
  utmMedium: string;
  utmMediumHelp: string;
  utmCampaign: string;
  utmCampaignHelp: string;
  utmTerm: string;
  utmTermHelp: string;
  utmContent: string;
  utmContentHelp: string;
  utmForceLowercase: string;
  utmPresets: string;
  utmPresetGoogleAds: string;
  utmPresetFacebook: string;
  utmPresetLinkedin: string;
  utmPresetEmail: string;
  utmPresetTwitter: string;
  utmPresetAffiliate: string;
  utmGeneratedUrl: string;
  utmTestLink: string;

  // 11. VcardQrGenerator
  vcardTitle: string;
  vcardDesc: string;
  vcardSectionPersonal: string;
  vcardFirstName: string;
  vcardLastName: string;
  vcardCompany: string;
  vcardJobTitle: string;
  vcardSectionContact: string;
  vcardMobile: string;
  vcardWorkPhone: string;
  vcardEmail: string;
  vcardSectionLocation: string;
  vcardWebsite: string;
  vcardStreet: string;
  vcardCity: string;
  vcardState: string;
  vcardZip: string;
  vcardCountry: string;
  vcardQrStyling: string;
  vcardFgColor: string;
  vcardBgColor: string;
  vcardCorrection: string;
  vcardSize: string;
  vcardPrintCard: string;
  vcardCopyRaw: string;

  // 12. WhatsAppLinkGenerator
  waTitle: string;
  waDesc: string;
  waCountrySelect: string;
  waPhoneLabel: string;
  waPhonePlaceholder: string;
  waMessageLabel: string;
  waMessagePlaceholder: string;
  waGeneratedLink: string;
  waOpenChat: string;
  waQrScan: string;

  // 13. WifiQrGenerator
  wifiTitle: string;
  wifiDesc: string;
  wifiSsid: string;
  wifiSsidPlaceholder: string;
  wifiPassword: string;
  wifiPasswordPlaceholder: string;
  wifiSecurity: string;
  wifiSecWpa: string;
  wifiSecWep: string;
  wifiSecNone: string;
  wifiHidden: string;
  wifiShowPassword: string;
  wifiPrintSign: string;
  wifiCopyString: string;

  // 14. ZalgoTextGenerator
  zalgoTitle: string;
  zalgoDesc: string;
  zalgoInputLabel: string;
  zalgoInputPlaceholder: string;
  zalgoIntensity: string;
  zalgoIntensityLow: string;
  zalgoIntensityMed: string;
  zalgoIntensityHigh: string;
  zalgoIntensityExtreme: string;
  zalgoUp: string;
  zalgoMid: string;
  zalgoDown: string;
  zalgoGenerateNew: string;
  zalgoOutputLabel: string;
}

export const BATCH7_SOCIAL_TEXT_TRANSLATIONS: Record<LanguageCode, Batch7SocialTextUiTranslations> = {
  en: BATCH7_SOCIAL_TEXT_PART1.en,
  es: BATCH7_SOCIAL_TEXT_PART1.es,
  pt: BATCH7_SOCIAL_TEXT_PART1.pt,
  de: BATCH7_SOCIAL_TEXT_PART1.de,
  fr: BATCH7_SOCIAL_TEXT_PART2.fr,
  it: BATCH7_SOCIAL_TEXT_PART2.it,
  id: BATCH7_SOCIAL_TEXT_PART2.id,
  nl: BATCH7_SOCIAL_TEXT_PART2.nl,
  pl: BATCH7_SOCIAL_TEXT_PART3.pl,
  tr: BATCH7_SOCIAL_TEXT_PART3.tr,
  vi: BATCH7_SOCIAL_TEXT_PART3.vi,
  ru: BATCH7_SOCIAL_TEXT_PART3.ru,
  ja: BATCH7_SOCIAL_TEXT_PART4.ja,
  ko: BATCH7_SOCIAL_TEXT_PART4.ko,
  ar: BATCH7_SOCIAL_TEXT_PART4.ar,
};

export function getBatch7SocialTextTranslations(lang: LanguageCode): Batch7SocialTextUiTranslations {
  return BATCH7_SOCIAL_TEXT_TRANSLATIONS[lang] || BATCH7_SOCIAL_TEXT_TRANSLATIONS.en;
}
