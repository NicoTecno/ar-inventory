import * as React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any;
      'a-entity': any;
      'a-camera': any;
      'a-box': any;
      'a-text': any;
      'a-assets': any;
      'a-asset-item': any;
      'a-plane': any;
      'a-light': any;
    }
  }
}

export {};