import { lazy } from 'react';
import type { ComponentType } from 'react';
import { siteNavigation } from './siteNavigation';

const pages = import.meta.glob<{ default: ComponentType }>('../pages/*.tsx');
const lazyLoad = (name: string) => lazy(pages[`../pages/${name}.tsx`]);

const routes = siteNavigation.map((link) => ({
  ...link,
  component: link.page ? lazyLoad(link.page) : undefined,
}));

export default routes