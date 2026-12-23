/**
 * micro:bit V2 UART
 */
//% color=#0066CC icon="\uf1eb" block="UART通信"
namespace microbitUART {

    /**
     * UART通信を開始
     */
    //% block="UART通信を開始 TX=P0 RX=P1 速度9600"
    //% weight=100
    export function begin(): void {
        serial.redirect(
            SerialPin.P0,
            SerialPin.P1,
            BaudRate.BaudRate9600
        )
    }

    /**
     * 文字列を送信
     */
    //% block="UARTで文字列 %text を送信"
    //% weight=90
    export function sendText(text: string): void {
        serial.writeLine(text)
    }

    /**
     * 数値を送信
     */
    //% block="UARTで数値 %value を送信"
    //% weight=80
    export function sendNumber(value: number): void {
        serial.writeLine("" + value)
    }

    /**
     * 文字列を受信
     */
    //% block="UARTで1行受信"
    //% weight=70
    export function receiveText(): string {
        return serial.readLine()
    }
}