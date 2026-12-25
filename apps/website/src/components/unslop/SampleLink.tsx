import React from 'react';
import NextLink, { type LinkProps } from 'next/link';
import { toSampleHref } from './sampleLinks';

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    children?: React.ReactNode;
  };

export default function SampleLink({ href, ...rest }: Props) {
  const mappedHref = typeof href === 'string' ? toSampleHref(href) : href;
  return <NextLink href={mappedHref} {...rest} />;
}
