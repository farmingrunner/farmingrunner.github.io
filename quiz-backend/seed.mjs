// Original educational examples; no quotations or claims of author endorsement.
const rows=[
['Same earnings, twice the price: earnings yield becomes?','순이익이 같고 가격이 두 배라면 이익수익률은?',['Half','Double','Unchanged','Zero'],['절반','두 배','동일','0'],0,'Earnings yield = earnings / price. Doubling price halves yield.','이익수익률 = 순이익 / 가격. 가격이 두 배면 수익률은 절반이다.'],
['A stock costs $100 and earns $5 per share. Earnings yield?','주가 100달러, 주당순이익 5달러라면 이익수익률은?',['2%','5%','10%','20%'],['2%','5%','10%','20%'],1,'5 / 100 = 5%.','5 / 100 = 5%.'],
['A stock costs $60 and EPS is $3. P/E?','주가 60달러, EPS 3달러라면 PER은?',['3x','10x','20x','60x'],['3배','10배','20배','60배'],2,'Price / EPS = 60 / 3 = 20.','주가 / EPS = 60 / 3 = 20.'],
['A $100 bond pays $4 annually. Coupon rate?','액면가 100달러인 채권이 매년 4달러를 지급하면 표면금리는?',['1%','2%','3%','4%'],['1%','2%','3%','4%'],3,'Annual coupon / face value = 4%.','연간 이자 / 액면가 = 4%.'],
['An asset falls from $100 to $80. Loss?','자산 가격이 100달러에서 80달러로 하락한 손실률은?',['20%','25%','10%','80%'],['20%','25%','10%','80%'],0,'(80−100)/100 = −20%.','(80−100)/100 = −20%.'],
['After falling 20%, what gain restores the original price?','20% 하락 후 원래 가격을 회복하려면 몇 % 상승해야 하나?',['20%','25%','30%','40%'],['20%','25%','30%','40%'],1,'100/80−1 = 25%.','100/80−1 = 25%.'],
['Which usually reduces concentration risk?','집중 위험을 일반적으로 줄이는 방법은?',['One stock','More leverage','Diversification','Ignoring risk'],['한 종목 집중','레버리지 확대','분산투자','위험 무시'],2,'Diversification can reduce asset-specific risk, not all risk.','분산투자는 개별 자산 위험을 줄일 수 있지만 모든 위험을 없애지는 못한다.'],
['What is the main risk of high leverage?','높은 레버리지의 주요 위험은?',['Guaranteed profit','No volatility','Lower debt','Magnified losses'],['수익 보장','변동성 제거','부채 감소','손실 확대'],3,'Borrowing magnifies gains and losses.','차입은 이익과 손실을 모두 확대한다.'],
['$100 grows 10% each year for two years. Value?','100달러가 2년간 매년 10%씩 성장하면?',['$121','$120','$110','$200'],['121달러','120달러','110달러','200달러'],0,'100 × 1.1² = 121.','100 × 1.1² = 121.'],
['A $1,000 investment pays $30 dividends. Dividend yield?','1,000달러 투자에 배당금 30달러라면 배당수익률은?',['0.3%','3%','30%','300%'],['0.3%','3%','30%','300%'],1,'30/1,000 = 3%.','30/1,000 = 3%.'],
['Revenue $100, expenses $80 (all costs). Net profit?','매출 100달러, 전체 비용 80달러라면 순이익은?',['$180','$80','$20','$100'],['180달러','80달러','20달러','100달러'],2,'100−80 = 20.','100−80 = 20.'],
['Assets $150, liabilities $90. Equity?','자산 150달러, 부채 90달러라면 자기자본은?',['$240','$150','$90','$60'],['240달러','150달러','90달러','60달러'],3,'Assets minus liabilities = 60.','자산−부채=60.'],
['Price $80, book value per share $40. P/B?','주가 80달러, 주당 장부가치 40달러라면 PBR은?',['2x','4x','0.5x','40x'],['2배','4배','0.5배','40배'],0,'80 / 40 = 2.','80 / 40 = 2.'],
['When market yields rise, existing fixed-rate bond prices typically?','시장 수익률이 상승하면 기존 고정금리 채권 가격은 일반적으로?',['Rise','Fall','Always unchanged','Double'],['상승','하락','항상 동일','두 배'],1,'Fixed cash flows discounted at a higher yield have lower present value.','고정 현금흐름을 더 높은 수익률로 할인하면 현재가치가 낮아진다.'],
['What does liquidity mean in investing?','투자에서 유동성이 의미하는 것은?',['Guaranteed return','Credit rating','Ability to trade without large price impact','High dividends'],['수익 보장','신용등급','큰 가격 충격 없이 거래하는 능력','높은 배당'],2,'Liquidity concerns ease of trading, not guaranteed profit.','유동성은 거래 용이성과 관련되며 수익을 보장하지 않는다.'],
['An investment rises 10%, then falls 10%. Final value from $100?','100달러가 10% 상승 후 10% 하락하면?',['$100','$101','$90','$99'],['100달러','101달러','90달러','99달러'],3,'100 × 1.10 × 0.90 = 99.','100 × 1.10 × 0.90 = 99.'],
['Portfolio is 60% A (+10%) and 40% B (0%). Return?','포트폴리오 A 60%(+10%), B 40%(0%)의 수익률은?',['6%','4%','10%','0%'],['6%','4%','10%','0%'],0,'0.6×10% + 0.4×0% = 6%.','0.6×10% + 0.4×0% = 6%.'],
['A $100 investment earns $5, with $1 fees. Net return?','100달러 투자에서 5달러 이익, 비용 1달러라면 순수익률은?',['5%','4%','6%','1%'],['5%','4%','6%','1%'],1,'(5−1)/100 = 4%.','(5−1)/100 = 4%.'],
['Which is not guaranteed by a high credit rating?','높은 신용등급이 보장하지 않는 것은?',['Assessment of credit risk','Relative credit quality','No default ever','A rating opinion'],['신용위험 평가','상대적 신용도','절대 부도 없음','등급 평가 의견'],2,'A rating is an opinion, not a guarantee against default.','신용등급은 평가 의견이지 부도 방지 보장이 아니다.'],
['If inflation is 5% and nominal return is 5%, exact real return?','물가 상승률과 명목 수익률이 모두 5%라면 정확한 실질 수익률은?',['5%','10%','−5%','0%'],['5%','10%','−5%','0%'],3,'1.05/1.05−1 = 0%.','1.05/1.05−1 = 0%.'],
['A property earns NOI $50,000 and costs $1 million. Cap rate?','부동산 NOI 5만 달러, 가격 100만 달러라면 자본환원율은?',['5%','10%','20%','50%'],['5%','10%','20%','50%'],0,'50,000/1,000,000 = 5%.','50,000/1,000,000 = 5%.'],
['Which is generally a cash-flow measure rather than a stock price measure?','일반적으로 주가가 아닌 현금흐름 지표는?',['Market capitalization','Operating cash flow','P/E ratio','Share price'],['시가총액','영업현금흐름','PER','주가'],1,'Operating cash flow tracks cash generated or used in operations.','영업현금흐름은 영업활동에서 창출·사용된 현금을 나타낸다.'],
['A $100 payment in one year discounted at 10% is worth approximately?','1년 후 100달러를 10%로 할인한 현재가치는 약 얼마인가?',['$110','$100','$90.91','$80'],['110달러','100달러','90.91달러','80달러'],2,'100/1.1 ≈ 90.91.','100/1.1 ≈ 90.91.'],
['What is a sensible first step before investing?','투자 전 합리적인 첫 단계는?',['Follow hype','Ignore costs','Assume guaranteed return','Understand risks and objectives'],['유행 추종','비용 무시','수익 보장 가정','위험과 목표 이해'],3,'Investment decisions should consider objectives, risks and costs.','투자는 목표, 위험, 비용을 고려해야 한다.']
];
const orders=[[2,0,3,1],[1,3,0,2],[3,2,1,0],[0,2,3,1],[1,0,2,3],[2,3,1,0],[3,0,1,2]]; export const questions=rows.map((r,i)=>{const order=orders[i%orders.length];return {id:i+1,en:{q:r[0],options:order.map(j=>r[2][j]),explanation:r[5]},ko:{q:r[1],options:order.map(j=>r[3][j]),explanation:r[6]},correct:order.indexOf(r[4]),release_at:'2026-12-07T15:00:00.000Z'}});
const q=s=>"'"+s.replaceAll("'","''")+"'";
if(process.argv[2]==='sql') for(const r of questions)console.log('INSERT OR IGNORE INTO questions VALUES('+[r.id,q(JSON.stringify(r.en)),q(JSON.stringify(r.ko)),r.correct,q(r.release_at)].join(',')+');');
