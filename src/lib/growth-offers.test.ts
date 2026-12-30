import { offers } from './growth-offers';
describe('owner-confirmed growth offers', () => {
 it('uses the updated monthly prices', () => { expect(offers.map(p => p.price)).toEqual([70000,120000,150000]); });
 it('uses updated three-month prepaid totals', () => { expect(offers.map(p => p.prepaid)).toEqual([190000,330000,400000]); });
 it('calculates savings against three monthly payments', () => { expect(offers.map(p => p.price*3-p.prepaid)).toEqual([20000,30000,50000]); });
 it('highlights the Customer Magnet plan', () => { expect(offers.filter(p => p.popular).map(p => p.id)).toEqual(['magnet']); });
});
