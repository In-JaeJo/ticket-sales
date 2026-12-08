/** 손님 화면의 판단 규칙. 화면 없이 테스트할 수 있게 Customer.tsx에서 떼어 냈다. */

export type DoneResult = 'completed' | 'cancelled' | 'soldOut' | 'duplicate' | 'noPass' | 'saleEnded' | 'busy';

/** 입장 후 구매할 수 있는 시간(초) */
export const PASS_SECONDS = 180;

/** 앞에 남은 사람 수. 커서가 내 번호표를 지나도 0 아래로 내려가지 않는다. */
export function peopleAhead(ticket: number, cursor: number): number {
  return Math.max(0, ticket - cursor);
}

/** 커서가 내 번호표에 닿으면 입장한다. */
export function isAdmitted(ticket: number, cursor: number): boolean {
  return cursor >= ticket;
}

/** 입장 후 남은 구매 시간(초). 시간이 지나면 0이다. */
export function passSecondsLeft(until: number, now: number): number {
  return Math.max(0, Math.round((until - now) / 1000));
}

/** 남은 구매 시간이 0이면 구매 버튼을 막는다. */
export function canBuy(secondsLeft: number): boolean {
  return secondsLeft > 0;
}

/**
 * 주문 응답을 화면 결과로 바꾼다. 200이면 결제 대기로 넘어가므로 null이다.
 * 409 SOLD_OUT은 매진, DUPLICATE는 이미 주문함, NO_PASS는 입장 시간 지남, 503은 혼잡이다.
 * 그 밖의 실패는 결과 화면이 아니라 안내 문구로 보여 주므로 null이다.
 */
export function orderResult(status: number, code: string | undefined): DoneResult | null {
  if (status === 200) return null;
  if (code === 'SOLD_OUT') return 'soldOut';
  if (code === 'DUPLICATE') return 'duplicate';
  if (code === 'NO_PASS') return 'noPass';
  if (status === 503) return 'busy';
  return null;
}

/** 다시 줄 서기 버튼은 입장 시간이 지났거나 혼잡했을 때만 보여 준다. */
export function canRetry(result: DoneResult): boolean {
  return result === 'noPass' || result === 'busy';
}
