import * as React from 'react';

import { BackendApiViewProps } from './BackendApi.types';

export default function BackendApiView(props: BackendApiViewProps) {
  return (
    <div>
      <span>{props.name}</span>
    </div>
  );
}
