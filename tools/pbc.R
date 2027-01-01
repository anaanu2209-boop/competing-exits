# Run from the project directory. Writes summary estimates only.
library(survival)
print(packageVersion("survival"))
stopifnot(nrow(pbc)==418, all(table(pbc$status)==c(232,25,161)))
years <- 1:10
days <- years*365
# Propagate event-free mass, counting a fraction q of transplants as censored.
# Risk sets always remove every recorded exit. Same-day censors exit after failures.
fit <- function(d) {
  times <- sort(unique(d$time))
  ix <- match(d$time,times)
  n <- rev(cumsum(rev(tabulate(ix,length(times)))))
  a <- tabulate(ix[d$status==2],length(times))/n
  b <- tabulate(ix[d$status==1],length(times))/n
  sapply((0:4)/4,function(q) {
    S <- cumprod(1-a-(1-q)*b)
    cif <- cumsum(c(1,head(S,-1))*a)
    c(0,cif)[1+findInterval(days,times)]
  })
}
set.seed(1701)
output <- lapply(c("all","trial"),function(group){
  d <- if(group=="all") pbc else subset(pbc,!is.na(trt))
  est <- fit(d)
  reference <- summary(survfit(Surv(time,factor(status))~1,d),times=days)
  km <- 1-summary(survfit(Surv(time,status==2)~1,d),times=days)$surv
  stopifnot(max(abs(reference$pstate[,3]-est[,1]))<1e-10, max(abs(km-est[,5]))<1e-10)
  # Paired resampling by individual. Never extrapolate beyond resampled follow-up.
  sims <- replicate(2000, {
    res <- d[sample.int(nrow(d),replace=TRUE),]
    m <- fit(res)
    m[days>max(res$time),] <- NA_real_
    m
  })
  ci <- function(mat) t(apply(mat,1,quantile,probs=c(.025,.975),na.rm=TRUE,names=FALSE))
  aj <- ci(sims[,1,])
  do.call(rbind,lapply(1:5,function(i){
    delta <- sims[,i,]-sims[,1,]
    interval <- ci(delta)
    data.frame(group,year=years,masked=(i-1)*25,n=nrow(d),
      risk=sapply(days,function(t)sum(d$time>=t)),
      deaths=sapply(days,function(t)sum(d$time<=t & d$status==2)),
      transplants=sapply(days,function(t)sum(d$time<=t & d$status==1)),
      aj=est[,1],aj_lo=aj[,1],aj_hi=aj[,2],scenario=est[,i],km=km,
      lo=interval[,1],hi=interval[,2],valid=rowSums(!is.na(delta)))
  }))
})
result <- do.call(rbind,output)
print(subset(result, masked==100 & year %in% c(5,8,10)))
write.csv(result,"data/pbc.csv",row.names=FALSE)
