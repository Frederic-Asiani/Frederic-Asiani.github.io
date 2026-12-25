# Reproducer of the frozen WDI extract.
d <- read.csv("wdi.csv", check.names = FALSE)
stopifnot(nrow(d) == 10, !anyDuplicated(d$year), !anyNA(d))
d <- d[order(d$year),]
first <- d[1,]; last <- d[nrow(d),]; previous <- d[nrow(d)-1,]
print(data.frame(
  growth_2024 = last$gdp_growth,
  growth_yoy_pp = last$gdp_growth-previous$gdp_growth,
  gdp_pc_change_pct = 100*(last$gdp_pc/first$gdp_pc-1),
  electricity_change_pp = last$electricity-first$electricity
))
# Three separate axes avoid conflating percentage and constant-dollar units.
par(mfrow=c(3,1), mar=c(3,4,2,1))
plot(d$year,d$gdp_growth,type='b',ylab='GDP growth (%)',xlab='Year',col='#007d9b')
plot(d$year,d$gdp_pc,type='b',ylab='2015 USD / capita',xlab='Year',col='#007d9b')
plot(d$year,d$electricity,type='b',ylab='Population (%)',xlab='Year',col='#007d9b')
