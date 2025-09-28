import { NativeModulesProxy, EventEmitter, Subscription } from 'expo-modules-core';

// Import the native module. On web, it will be resolved to BackendApi.web.ts
// and on native platforms to BackendApi.ts
import BackendApiModule from './src/BackendApiModule';
import BackendApiView from './src/BackendApiView';
import { ChangeEventPayload, BackendApiViewProps } from './src/BackendApi.types';

// Get the native constant value.
export const PI = BackendApiModule.PI;

export function hello(): string {
  return BackendApiModule.hello();
}

export async function setValueAsync(value: string) {
  return await BackendApiModule.setValueAsync(value);
}

const emitter = new EventEmitter(BackendApiModule ?? NativeModulesProxy.BackendApi);

export function addChangeListener(listener: (event: ChangeEventPayload) => void): Subscription {
  return emitter.addListener<ChangeEventPayload>('onChange', listener);
}

export { BackendApiView, BackendApiViewProps, ChangeEventPayload };
