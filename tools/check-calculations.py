"""Independently recompute worked values without machine-learning packages."""
import json
import math
from fractions import Fraction
from pathlib import Path

root=Path(__file__).resolve().parents[1]
def data(ch, part):
    file=root/"content"/f"ch{ch:02}"/(part+".js")
    return {p["id"]:p for p in json.loads(file.read_text("utf-8").split(" = ",1)[1].strip()[:-1])}

def close(a,b,tol=1e-8):
    assert math.isclose(a,b,rel_tol=tol,abs_tol=tol),(a,b)

def network(a,b):
    x=[1,2]
    hidden=[max(0,sum(w*v for w,v in zip(row,x))) for row in a]
    output=max(0,sum(w*v for w,v in zip(b,hidden)))
    return output,(output-5)**2/2

w1=[[1,0],[0,1]]
w2=[1,1]
assert network(w1,w2)==(3,2)
step=1e-5
for weights in [*w1,w2]:
    for j,expected in enumerate([-2,-4]):
        v=weights[j]
        weights[j]=v+step
        upper=network(w1,w2)[1]
        weights[j]=v-step
        lower=network(w1,w2)[1]
        weights[j]=v
        close((upper-lower)/(2*step),expected)
for q in [data(3,"quiz")[k] for k in ("4.19","4.20")]+[data(3,"practice")[k] for k in ("4.24","4.25")]:
    assert r"\begin{bmatrix}1&0\\0&1\end{bmatrix}" in q["prompt"]
    assert r"\begin{bmatrix}1&1\end{bmatrix}" in q["prompt"]
assert data(3,"quiz")["4.19"]["key"]=="C" and data(3,"quiz")["4.20"]["key"]=="D"
def entropy(p):
    return -sum(v*math.log2(v) for v in (p,1-p) if v)
close(entropy(.7),.881290899)
close(entropy(9/14)*math.log(2),.65175656,1e-7)
close(entropy(9/14)-10/14*entropy(2/5),.2467498198)
assert data(4,"quiz")["5.2"]["accept"]=="BC"

def guide(ch):
    module=root/"content"/f"ch{ch:02}"/"guide.js"
    return json.loads(module.read_text("utf-8").split(" = ",1)[1].strip()[:-1])

def check_rows(ch, q):
    return guide(ch)["checks"][q][2]

for _, correct, wrong, percent in check_rows(1, "1.1"):
    assert correct + wrong == 100 and percent == f"{correct}%"
assert min(check_rows(2, "2.12"), key=lambda r:r[2])[0] == "Nông"
_,validation=check_rows(2, "2.19")
assert validation[1:].index(min(validation[1:]))+1 == 3
for x,h,separate,combined in check_rows(3,"4.11"):
    x,h=[int(str(n).replace("−","-")) for n in (x,h)]
    assert h == 2*x+1 and separate == 3*h+4 == combined == 6*x+7
for chapter, ident, samples in [(4,"5.5",[1,1,7]),(6,"7.2",[0,2,10])]:
    for center,distances,total,squared in check_rows(chapter, ident):
        deltas=[abs(x-center) for x in samples]
        assert list(map(int,distances.split(","))) == deltas
        assert sum(deltas) == total and sum(d*d for d in deltas) == squared
for _,prices,mean in check_rows(4, "5.9"):
    assert sum(map(int,prices.split(" và "))) == 2*mean
for y,prob,loss,mse in check_rows(5,"6.2"):
    p=.8 if y==1 else .2
    close(float(prob.replace(",",".")), p)
    close(float(loss.replace(",",".")), -math.log(p),.0005)
    close(float(mse.replace(",",".")), (.8-y)**2)
for start,partner,end,cost in check_rows(6,"7.6"):
    a,b=map(int,start.split(" và "))
    assert partner == (0 if abs(4-a)<abs(4-b) else 10)
    centers=list(map(int,end.split(" và ")))
    assert sum(min((x-t)**2 for t in centers) for x in (0,4,10)) == cost
weights=check_rows(7,"8.11")
assert sum(Fraction(row[-1]) for row in weights)==1
for _,result,old,new in weights:
    assert Fraction(new)/Fraction(old)==(2 if result=="Sai" else Fraction(2,3))
for yes,n,before,after in check_rows(7,"8.19"):
    for total,rate in [(n,before),(n+1,after)]:
        close(100*yes/total,float(rate[:-1].replace(",",".")),.0001)
for _,pos,neg,total in check_rows(8,"dg10"):
    assert pos+neg==total and pos*20==total
splits=check_rows(8,"dg11")
for _,train,test in splits:
    assert sorted((train+", "+test).split(", "))==list("ABCDEF")
assert set.intersection(*(set(r[2].split(", ")) for r in splits))=={"B"}
print("PASS 12 added quiz tables and validation stopping point")

# Recover parent counts before measuring the reduction. A list of plausible
# branch probabilities can still describe an impossible distribution.
for q,measure,reduction in [("5.13",entropy,.25),("5.17",lambda p:2*p*(1-p),1/6)]:
    rows=check_rows(4,q)
    children=rows if q=="5.13" else rows[1:]
    yes=sum(r[1] for r in children)
    no=sum(r[2] for r in children)
    assert (yes,no)==(4,4)
    if q=="5.17": assert rows[0][1:3]==[yes,no]
    after=0
    for _,a,b,value in children:
        part=measure(a/(a+b))
        close(part,float(Fraction(value)))
        after+=(a+b)/(yes+no)*part
    close(measure(yes/(yes+no))-after,reduction)

def val(v):
    return float(Fraction(str(v).replace(",",".").replace("−","-").removeprefix("≈ ")))
for c,cost_a,cost_b,decision in check_rows(5,"6.8"):
    expected=1+2*val(c)
    close(expected,float(str(cost_a).replace(",",".")))
    close(cost_b,4)
    assert decision==("Đầu" if expected<4 else "Sau" if expected>4 else "Hòa")
for yf,slack,_ in check_rows(5,"6.19"):
    close(val(slack),max(0,1-val(yf)))
for _,old,new in check_rows(1,"1.9"):
    assert old+1==new
for _,w,loss in check_rows(3,"3.3"):
    close((val(w)-4)**2,val(loss))
for _,w,point,status in check_rows(3,"3.15"):
    close(2*val(w),val(point))
    assert (val(point)<0)==(status=="Đúng")
for a,b,y,product in check_rows(6,"pca03"):
    close(val(a)**2,val(b))
    close(val(b)-2/3,val(y))
    close(val(a)*val(y),val(product))
for n,once,all_draws in check_rows(7,"8.3"):
    close(val(once),1-1/n)
    close(val(all_draws),val(once)**n,.000501)
for err,ratio,alpha in check_rows(7,"8.13"):
    close((1-val(err))/val(err),val(ratio))
    close(.5*math.log(val(ratio)),val(alpha),.000501)
for first,second,avg,sq in check_rows(7,"8.20"):
    close(avg,(first+second)/2)
    close(sq,(avg-10)**2)
for _,correct,total,rate in check_rows(8,"dg04"):
    close(correct/total,val(rate))
print("PASS worked tables for Laplace, GD, PLA, tree splits, soft SVM, PCA, bootstrap, voting and F1")
x=5
for fx in [4.24,2.1664,1.419904,1.15116544]:
    x-=.2*(2*x-4)
    close(x*x-4*x+5,fx)
pts=[(2,5),(3,2),(5,1),(6,4),(7,3),(4,4)]
centers=[pts[0],pts[4]]
dist=lambda a,b:sum((i-j)**2 for i,j in zip(a,b))
for _ in range(2):
    labels=[min(range(2),key=lambda k:dist(p,centers[k])) for p in pts]
    assert labels==[0,0,1,1,1,0]
    centers=[tuple(sum(p[j] for p,k0 in zip(pts,labels) if k0==k)/labels.count(k)
                   for j in range(2)) for k in range(2)]
close(sum(dist(p,centers[k]) for p,k in zip(pts,labels)),40/3)
for clusters,expected in [(((0,),(4,5,9)),14),(((0,4),(5,9)),16)]:
    means=[sum(group)/len(group) for group in clusters]
    cost=0
    for i,group in enumerate(clusters):
        for point in group:
            assert abs(point-means[i]) < abs(point-means[1-i])
            cost+=(point-means[i])**2
    close(cost,expected)
    assert f"= {expected}." in guide(6)["questions"]["7.4"][2]
for p,side in [((1,1),1),((2,2),1),((2,0),-1)]:
    close(-p[0]+p[1]+1,side)
close(.5*math.log(.9/.1),1.098612289)
src=[(-2,-2),(-1,-1),(1,1),(2,2)]
for angle,variance in [(0,2.5),(45,5),(-45,0)]:
    rad=math.radians(angle)
    close(sum((a*math.cos(rad)+b*math.sin(rad))**2 for a,b in src)/4,variance)
cm=((8,1,1),(2,3,0),(1,1,3))
tp=[cm[k][k] for k in range(3)]
rows=list(map(sum,cm))
cols=list(map(sum,zip(*cm)))
close(sum(2*t/(r+c) for t,r,c in zip(tp,rows,cols))/3,.676190476)
close(sum(tp)/sum(rows),.7)
print("PASS finite-difference ANN gradients, ID3 entropy/gain, GD trajectory, SVM margins, K-means WCSS, AdaBoost, PCA and macro/micro-F1")
