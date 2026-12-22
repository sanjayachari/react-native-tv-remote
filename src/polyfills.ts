// Polyfills for react-native-androidtv-remote
import { Buffer } from 'buffer';
import process from 'process';
import { EventEmitter } from 'events';

// Global polyfills
if (typeof (global as any).Buffer === 'undefined') {
  (global as any).Buffer = Buffer;
}

if (typeof (global as any).process === 'undefined') {
  (global as any).process = process;
}

if (typeof (global as any).EventEmitter === 'undefined') {
  (global as any).EventEmitter = EventEmitter;
}

// Ensure util is available
import util from 'util';
if (typeof (global as any).util === 'undefined') {
  (global as any).util = util;
}
