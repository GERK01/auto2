let sensor = 0
wuKong.setAllMotor(-40, -40)
basic.forever(function () {
    sensor = sonarbit.sonarbit_distance(Distance_Unit.Distance_Unit_cm, DigitalPin.P1)
    if (sensor < 20 && sensor > 1) {
        wuKong.setAllMotor(-20, 20)
        basic.pause(randint(0, 10))
    } else {
        wuKong.setAllMotor(-40, -40)
    }
})
