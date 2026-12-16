# تحقق علمي مستقل من مفاتيح الإجابة الحسابية
import json,math
d=json.load(open('/home/claude/qf/data.json'));M={it['n']:it for it in d['items'] if it['k']=='mc'};F={it['n']:it for it in d['items'] if it['k']=='tf'}
def val(n):
    t=M[n]['o'][M[n]['a']];return float(t.split()[0].replace('−','-'))
A=[[14,8,4],[16,5,-4],[9,10,10]];p=[.2,.5,.3]
xs=[136,132,148,131,145,134,121,142,131,140];mean=sum(xs)/10;ss=sum((x-mean)**2 for x in xs)
s2=ss/10;sb=math.sqrt(s2)*math.sqrt(10/9)
# أدنى تكلفة
C=[[8,6,9],[10,12,7],[4,5,3]];sup=[800,600,1000];dem=[1200,500,700];cells=sorted((C[i][j],i,j) for i in range(3) for j in range(3));tot=0;su=sup[:];de=dem[:]
for c,i,j in cells:
    q=min(su[i],de[j]);tot+=q*c;su[i]-=q;de[j]-=q
G=[[5,9,2,8],[18,7,5,6],[10,-4,3,7]];mm=max(min(r) for r in G);Mm=min(max(r[j] for r in G) for j in range(4))
lam,mu=9/5,10/5
chk={7:sum(a*b for a,b in zip(A[0],p)),10:sum(A[2])/3,13:1-.8,14:.6+.5-.3,15:.2*.3,16:mean,17:s2,18:mean+2.26*sb,23:10*3+12*5,25:tot,
 26:math.sqrt(2*10*1000/.5),27:5*500/50+2*50/2+10*500,28:math.sqrt(2*75*9600/16),29:math.sqrt(2*200*10000/500)*math.sqrt(25000/15000),30:500/6,
 31:lam/(mu-lam),32:.75**2/(1*.25),33:1/(1-.75),34:mm if mm==Mm else None}
bad=[n for n,v in chk.items() if v is None or abs(val(n)-v)>0.012*max(1,abs(v))]
print('mean',mean,'s2',s2,'UCL',round(mean+2.26*sb,2),'transport',tot,'game',mm,Mm)
# معايير القرار
assert ['السندات','الأسهم','الودائع'][max(range(3),key=lambda i:min(A[i]))]==M[8]['o'][M[8]['a']]
assert ['السندات','الأسهم','الودائع'][max(range(3),key=lambda i:max(A[i]))]==M[9]['o'][M[9]['a']]
assert M[12]['o'][M[12]['a']]=='4'
print('خطأ في:',bad or 'لا شيء'); assert not bad
print('عدد:',len(M),len(F))
