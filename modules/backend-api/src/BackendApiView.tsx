import { requireNativeViewManager } from 'expo-modules-core';
import * as React from 'react';

import { BackendApiViewProps } from './BackendApi.types';

const NativeView: React.ComponentType<BackendApiViewProps> =
  requireNativeViewManager('BackendApi');

export default function BackendApiView(props: BackendApiViewProps) {
  return <NativeView {...props} />;
}
