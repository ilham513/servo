basic.forever(function () {
    basic.showIcon(IconNames.Yes)
    servos.P2.setAngle(90)
    basic.pause(2000)
    basic.showIcon(IconNames.No)
    servos.P2.setAngle(0)
    basic.pause(2000)
})
