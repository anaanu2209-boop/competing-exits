# Verify fractional censoring by exhaustive discrete recoding on a toy sample.
library(survival)
d <- data.frame(time=c(1,1,1,2,3,3,4,6), status=c(1,1,2,0,1,2,2,0))
trans <- which(d$status==1)
masks <- as.matrix(expand.grid(rep(list(0:1),length(trans))))
exact <- apply(masks,1,function(bits){
  r <- d
  r$status[trans[bits==1]] <- 0
  f <- survfit(Surv(time,factor(status,levels=0:2))~1,r)
  summary(f,times=5)$pstate[1,3]
})
for(q in (0:4)/4){
  probs <- apply(masks,1,function(bits)prod(ifelse(bits==1,q,1-q)))
  # At t=1 the denominator is 8. At 3 it is 4, then at 4 it is 2.
  s1 <- 1-(1+2*(1-q))/8
  s3 <- s1*(1-(1+(1-q))/4)
  fractional <- 1/8+s1/4+s3/2
  stopifnot(abs(fractional-sum(exact*probs))<1e-12)
  cat(q,fractional,"verified against all 8 patterns\n")
}
