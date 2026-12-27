#include <math.h>
#include <string.h>
typedef struct{double x,y;}V; static V s_(V a,V b){return(V){a.x-b.x,a.y-b.y};} static V a_(V a,V b){return(V){a.x+b.x,a.y+b.y};} static V m_(V a,double k){return(V){a.x*k,a.y*k};}
static double d_(V a,V b){return a.x*b.x+a.y*b.y;} static V n_(V a){double l=sqrt(d_(a,a));return l>0?m_(a,1/l):a;}
static V bz(V*b,double t){double u=1-t;return a_(a_(m_(b[0],u*u*u),m_(b[1],3*u*u*t)),a_(m_(b[2],3*u*t*t),m_(b[3],t*t*t)));}
static double U[200000]; static double*O; static int N;
static void out(V*b){for(int i=1;i<4;i++){O[N++]=b[i].x;O[N++]=b[i].y;}}
static void gen(V*p,int f,int l,V t1,V t2,V*b){double C00=0,C01=0,C11=0,X0=0,X1=0;V P0=p[f],P3=p[l];for(int i=f;i<=l;i++){double t=U[i],u=1-t,b0=u*u*u,b1=3*u*u*t,b2=3*u*t*t,b3=t*t*t;V A1=m_(t1,b1),A2=m_(t2,b2);C00+=d_(A1,A1);C01+=d_(A1,A2);C11+=d_(A2,A2);V T=s_(p[i],a_(m_(P0,b0+b1),m_(P3,b2+b3)));X0+=d_(A1,T);X1+=d_(A2,T);}
 double D=C00*C11-C01*C01,a1=0,a2=0,L=sqrt(d_(s_(P3,P0),s_(P3,P0)));if(fabs(D)>1e-9){a1=(X0*C11-X1*C01)/D;a2=(C00*X1-C01*X0)/D;}if(a1<L*1e-3||a2<L*1e-3||a1>L*3||a2>L*3)a1=a2=L/3;b[0]=P0;b[3]=P3;b[1]=a_(P0,m_(t1,a1));b[2]=a_(P3,m_(t2,a2));}
static V tan1(V*p,int f,int l){int k=f+2<l?f+2:l;V v=s_(p[k],p[f]);if(d_(v,v)==0)v=s_(p[l],p[f]);return n_(v);} static V tan2(V*p,int f,int l){int k=l-2>f?l-2:f;V v=s_(p[k],p[l]);if(d_(v,v)==0)v=s_(p[f],p[l]);return n_(v);}
static void fit(V*p,int f,int l,V t1,V t2,double e){V b[4];if(l-f<2){double L=sqrt(d_(s_(p[l],p[f]),s_(p[l],p[f])))/3;b[0]=p[f];b[3]=p[l];b[1]=a_(p[f],m_(t1,L));b[2]=a_(p[l],m_(t2,L));
 b[1]=a_(p[f],m_(s_(p[l],p[f]),1./3));b[2]=a_(p[f],m_(s_(p[l],p[f]),2./3));out(b);return;}
 U[f]=0;for(int i=f+1;i<=l;i++)U[i]=U[i-1]+sqrt(d_(s_(p[i],p[i-1]),s_(p[i],p[i-1])));double T=U[l];if(T==0)return;for(int i=f;i<=l;i++)U[i]/=T;int sp=(f+l)/2;double mx=0;
 for(int it=0;it<6;it++){gen(p,f,l,t1,t2,b);mx=0;sp=(f+l)/2;for(int i=f+1;i<l;i++){V d=s_(bz(b,U[i]),p[i]);double q=d_(d,d);if(q>mx){mx=q;sp=i;}}if(mx<e*e){out(b);return;}if(mx>e*e*30)break;
  for(int i=f+1;i<l;i++){double t=U[i],u=1-t;V d=s_(bz(b,t),p[i]);V q1=a_(a_(m_(s_(b[1],b[0]),3*u*u),m_(s_(b[2],b[1]),6*u*t)),m_(s_(b[3],b[2]),3*t*t));V q2=a_(m_(a_(s_(b[2],m_(b[1],2)),b[0]),6*u),m_(a_(s_(b[3],m_(b[2],2)),b[1]),6*t));double dn=d_(q1,q1)+d_(d,q2);if(fabs(dn)>1e-9){t-=d_(d,q1)/dn;if(t>=0&&t<=1)U[i]=t;}}}
 int a=sp-2<f?f:sp-2,c=sp+2>l?l:sp+2;V t=n_(s_(p[a],p[c]));if(d_(t,t)==0)t=n_(s_(p[sp-1],p[sp]));fit(p,f,sp,t1,t,e);fit(p,sp,l,m_(t,-1),t2,e);}
/* p: closed polyline without the repeated end; c: corner flags; returns numbers written: start x,y then cubics */
int go(double*q,char*c,int n,double e,double*o){V*p=(V*)q;static V r[200000];O=o;N=0;int s=0;for(;s<n&&!c[s];s++);if(s==n)s=0;for(int i=0;i<=n;i++)r[i]=p[(s+i)%n];o[0]=r[0].x;o[1]=r[0].y;N=2;int f=0;for(int i=1;i<=n;i++)if(i==n||c[(s+i)%n]){fit(r,f,i,tan1(r,f,i),tan2(r,f,i),e);f=i;}return N;}
