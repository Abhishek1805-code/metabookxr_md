/**
 * Metabook motor driver blocks for the BBC micro:bit.
 * Drives four DC motors with two pins per motor (no I2C).
 */
//% color="#E8590C" icon="\uf1b9" block="Metabook Motors" weight=90
namespace Metabook {

    export enum MotorDirection {
        //% block="forward"
        Forward,
        //% block="reverse"
        Reverse
    }

    export enum Motors {
        //% block="motor 1"
        Motor1,
        //% block="motor 2"
        Motor2,
        //% block="motor 3"
        Motor3,
        //% block="motor 4"
        Motor4
    }

    // Pin that carries the speed signal when a motor runs forward
    function forwardPin(motor: Motors): number {
        switch (motor) {
            case Motors.Motor1: return DigitalPin.P0;
            case Motors.Motor2: return DigitalPin.P12;
            case Motors.Motor3: return DigitalPin.P1;
            default: return DigitalPin.P14;
        }
    }

    // Pin that carries the speed signal when a motor runs in reverse
    function reversePin(motor: Motors): number {
        switch (motor) {
            case Motors.Motor1: return DigitalPin.P16;
            case Motors.Motor2: return DigitalPin.P8;
            case Motors.Motor3: return DigitalPin.P2;
            default: return DigitalPin.P15;
        }
    }

    /**
     * Turn a motor on in the chosen direction at the chosen speed.
     * @param motor which motor to turn on
     * @param dir which way to spin
     * @param speed speed from 0 to 100, eg: 50
     */
    //% blockId=metabook_motor_on
    //% block="turn $motor on direction $dir speed $speed"
    //% speed.min=0 speed.max=100 speed.defl=50
    //% weight=100
    export function motorOn(motor: Motors, dir: MotorDirection, speed: number): void {
        const output = Math.round(Math.max(0, Math.min(100, speed)) * 10);
        let drive = forwardPin(motor);
        let idle = reversePin(motor);
        if (dir == MotorDirection.Reverse) {
            drive = reversePin(motor);
            idle = forwardPin(motor);
        }
        // Release the idle pin first, so its PWM channel is free for the drive pin
        pins.digitalWritePin(<DigitalPin>idle, 0);
        pins.analogWritePin(<AnalogPin><number>drive, output);
    }

    /**
     * Turn a motor off.
     * @param motor which motor to turn off
     */
    //% blockId=metabook_motor_off
    //% block="turn off $motor"
    //% weight=90
    export function motorOff(motor: Motors): void {
        pins.digitalWritePin(<DigitalPin>forwardPin(motor), 0);
        pins.digitalWritePin(<DigitalPin>reversePin(motor), 0);
    }
}
