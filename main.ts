/**
 * micro:bit V2 UART
 * MakeCode Arcade UART Extension
 */

//% color=#0066CC icon="\uf1eb" block="UART通信"
namespace microbitUART {

    /**
     * UART通信を開始
     * TX = P0
     * RX = P1
     * BaudRate = 9600
     */
    //% block="UART通信を開始 TX=P0 RX=P1 速度9600"
    //% weight=100
    export function begin(): void {

        const tx = pins.pinByCfg(DAL.CFG_PIN_P0)
        const rx = pins.pinByCfg(DAL.CFG_PIN_P1)

        if (tx && rx) {
            serial.redirect(
                tx,
                rx,
                BaudRate.BaudRate9600
            )
        }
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
