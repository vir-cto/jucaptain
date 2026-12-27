export type ModuleMoney = { commissionPercent: number; platformFeePaise: number; gstPercent: number };

export function quote(pricePaise: number, money: ModuleMoney) {
  const commissionPaise = Math.round(pricePaise * (money.commissionPercent || 0) / 100);
  const beforeTax = pricePaise + (money.platformFeePaise || 0);
  const gstPaise = Math.round(beforeTax * (money.gstPercent || 0) / 100);
  return {
    commissionPaise,
    platformFeePaise: money.platformFeePaise || 0,
    gstPaise,
    userPaysPaise: beforeTax + gstPaise,
    youEarnPaise: Math.max(0, pricePaise - commissionPaise),
  };
}