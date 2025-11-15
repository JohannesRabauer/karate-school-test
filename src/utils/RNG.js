/**
 * Small seedable RNG (Mulberry32) for deterministic spawn behavior
 */
export default class RNG {
  constructor(seed = Date.now()){
    this.seed = seed >>> 0;
    this.state = this.seed;
  }

  next(){
    // mulberry32
    let t = this.state += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  range(min, max){
    return min + this.next() * (max - min);
  }
}
