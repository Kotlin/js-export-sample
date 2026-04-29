import { describe, it, expect } from 'vitest';
import {jsBar} from 'kmp-lib/shared/com/github/jetbrains/jsexport/JSSource.export.mjs';
import {ClassFromA} from 'kmp-lib/module-a/com/github/jetbrains/modulea/ACommon.export.mjs';
import {ClassFromB} from 'kmp-lib/module-b/com/github/jetbrains/moduleb/BCommon.export.mjs';
import {jsModuleABar} from 'kmp-lib/module-a/com/github/jetbrains/modulea/JSASource.export.mjs';
import {jsModuleBBar} from 'kmp-lib/module-b/com/github/jetbrains/moduleb/JSBSource.export.mjs';
import {useClassFromA, useClassFromB, sharedFunction} from 'kmp-lib/shared/com/github/jetbrains/jsexport/Common.export.mjs';

describe('Shared', () => {
  it('sharedFunction should return the expected result', () => {
    expect(sharedFunction()).toBe(15);
  });

  it('useClassFromA should return an instance with the expected hello()', () => {
    const result = useClassFromA();
    expect(result.hello()).toBe('Hello from class_A');
  });

  it('useClassFromB should return an instance with the expected hello()', () => {
    const result = useClassFromB();
    expect(result.hello()).toBe('Hello from class_B');
  });

  it('jsBar should return the expected result', () => {
    expect(jsBar()).toBe(125);
  });
});

describe('ModuleA', () => {
  it('ClassFromA hello() should return the expected result', () => {
    const instance = new ClassFromA('A');
    expect(instance.hello()).toBe('Hello from A');
  });

  it('jsModuleABar should return the expected result', () => {
    expect(jsModuleABar()).toBe(54321);
  });
});

describe('ModuleB', () => {
  it('ClassFromB hello() should return the expected result', () => {
    const instance = new ClassFromB('B');
    expect(instance.hello()).toBe('Hello from B');
  });

  it('jsModuleBBar should return the expected result', () => {
    expect(jsModuleBBar()).toBe(12345);
  });
});
