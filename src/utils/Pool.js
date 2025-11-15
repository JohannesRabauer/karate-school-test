/**
 * Very small object pool to reuse sprites or data objects
 */
export default class Pool {
  constructor(createFn, size=10){
    this.createFn = createFn;
    this.items = [];
    for (let i=0;i<size;i++) this.items.push(this.createFn());
  }

  acquire(){
    return this.items.length? this.items.pop() : this.createFn();
  }

  release(obj){
    this.items.push(obj);
  }
}
