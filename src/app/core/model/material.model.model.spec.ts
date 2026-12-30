import { Material } from './material.model.model';

describe('Material', () => {
  it('should have a Material type', () => {
    const material = {} as Material;
    expect(material).toBeTruthy();
  });
});
