import type {ReactNode} from 'react';
import Layout from '@theme-original/Layout';
import type LayoutType from '@theme/Layout';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';

type Props = WrapperProps<typeof LayoutType>;

// The API reference is a page of the Scalar plugin, which renders the layout without a title or description:
// search engines would list it as just "Ragbag". Every other page passes its own.
const reference = {
  title: 'API reference',
  description:
    'Every endpoint of the Ragbag REST API: spaces, collections, links, search and more, generated from the OpenAPI description of the server.',
};

export default function LayoutWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  const defaults = pathname.startsWith('/api/reference') ? reference : {};
  return <Layout {...defaults} {...props} />;
}
