export interface NavItem {
  label: string;
  path: string;
  thumbnail?: string;
  anchor?: string;
  children?: NavItem[];
}

export interface TopNavItem {
  label: string;
  path: string;
}

export const topNav: TopNavItem[] = [
  { label: 'Design at Leland', path: '/design-at-leland' },
  { label: 'Foundations', path: '/foundations' },
  { label: 'Components', path: '/components' },
  { label: 'Patterns', path: '/patterns' },
  { label: 'Resources', path: '/resources' },
];

import logoThumbnail from '../assets/thumbnails/Logo-Thumbnail.png';
import fontsThumbnail from '../assets/thumbnails/fonts-thumbnail.png';
import colorsThumbnail from '../assets/thumbnails/colors-thumbnial.png';
import skillsThumbnail from '../assets/thumbnails/skills-thumbnail.png';

export const sidebarNav: Record<string, NavItem[]> = {
  '/design-at-leland': [
    { label: 'Overview', path: '/design-at-leland/overview' },
    { label: 'Mission', path: '/design-at-leland/mission' },
    { label: 'Principles', path: '/design-at-leland/principles' },
    { label: 'Team', path: '/design-at-leland/team' },
  ],
  '/foundations': [
    { label: 'Logo', path: '/foundations/logo' },
    {
      label: 'Color',
      path: '/foundations/color',
      thumbnail: colorsThumbnail,
      children: [
        { label: 'Core colors', path: '/foundations/color', anchor: 'core-colors' },
        { label: 'Usage', path: '/foundations/color', anchor: 'usage' },
        { label: 'Product colors', path: '/foundations/color', anchor: 'product-colors' },
      ],
    },
    { label: 'Typography', path: '/foundations/typography' },
    { label: 'Spacing', path: '/foundations/spacing' },
    { label: 'Grid & layout', path: '/foundations/grid-and-layout' },
    { label: 'Iconography', path: '/foundations/iconography' },
    { label: 'Illustration', path: '/foundations/illustration' },
    { label: 'Motion', path: '/foundations/motion' },
    { label: 'Photography', path: '/foundations/photography' },
    { label: 'Radius', path: '/foundations/radius' },
    { label: 'Shadows', path: '/foundations/shadows' },
    { label: 'Tone of voice', path: '/foundations/tone-of-voice' },
  ],
  '/components': [
    { label: 'Alert', path: '/components/alert' },
    { label: 'Avatar', path: '/components/avatar' },
    { label: 'Badge', path: '/components/badge' },
    { label: 'Breadcrumb', path: '/components/breadcrumb' },
    { label: 'Button', path: '/components/button' },
    { label: 'Card', path: '/components/card' },
    { label: 'Checkbox', path: '/components/checkbox' },
    { label: 'Dialog', path: '/components/dialog' },
    { label: 'Divider', path: '/components/divider' },
    { label: 'Icon button', path: '/components/icon-button' },
    { label: 'Input', path: '/components/input' },
    { label: 'Link', path: '/components/link' },
    { label: 'Pagination', path: '/components/pagination' },
    { label: 'Progress', path: '/components/progress' },
    { label: 'Radio', path: '/components/radio' },
    { label: 'Select', path: '/components/select' },
    { label: 'Stack', path: '/components/stack' },
    { label: 'Switch', path: '/components/switch' },
    { label: 'Tabs', path: '/components/tabs' },
    { label: 'Tag', path: '/components/tag' },
    { label: 'Textarea', path: '/components/textarea' },
    { label: 'Toast', path: '/components/toast' },
    { label: 'Tooltip', path: '/components/tooltip' },
  ],
  '/patterns': [
    { label: 'Forms', path: '/patterns/forms' },
    { label: 'Empty states', path: '/patterns/empty-states' },
    { label: 'Loading', path: '/patterns/loading' },
    { label: 'Error handling', path: '/patterns/error-handling' },
    { label: 'Data tables', path: '/patterns/data-tables' },
    { label: 'Search', path: '/patterns/search' },
    { label: 'Filtering', path: '/patterns/filtering' },
  ],
  '/resources': [
    { label: 'Getting started', path: '/resources/getting-started' },
    {
      label: 'Logo',
      path: '/resources/logo',
      thumbnail: logoThumbnail,
      children: [
        { label: 'Full logo', path: '/resources/logo', anchor: 'full-logo' },
        { label: 'Icon', path: '/resources/logo', anchor: 'icon' },
        { label: 'Usage guidelines', path: '/resources/logo', anchor: 'usage-guidelines' },
      ],
    },
    {
      label: 'Fonts',
      path: '/resources/fonts',
      thumbnail: fontsThumbnail,
      children: [
        { label: 'Typefaces', path: '/resources/fonts', anchor: 'typefaces' },
        { label: 'Usage guidelines', path: '/resources/fonts', anchor: 'usage-guidelines' },
        { label: 'Type scale', path: '/resources/fonts', anchor: 'type-scale' },
      ],
    },
    { label: 'Skills', path: '/resources/skills', thumbnail: skillsThumbnail },
    { label: 'Design tokens', path: '/resources/design-tokens' },
    { label: 'Figma libraries', path: '/resources/figma-libraries' },
    { label: 'Contributing', path: '/resources/contributing' },
    { label: 'Changelog', path: '/resources/changelog' },
  ],
};
