'use client'

import { FiCheck, FiChevronRight, FiPhone, FiPhoneCall } from 'react-icons/fi'
import type { ClientStatus } from '@/lib/client-status'
import type { PublicCall } from '@/lib/public-calls'
import { CASE_TYPE_LABEL, callbackQueue, caseType, formatPhone, relativeWhen, todayStats } from './logic'
import { EmptyState, Skeleton, cx } from './ui'
import s from './bos.module.css'

// "Idag" — startvyn. Byggd för telefonen: personalen öppnar den mellan två
// patienter eller två uppdrag, ser vad som väntar, ringer med ett tryck och
// bockar av med ett tryck till. Allt annat finns under "Alla ärenden".

export default function TodayView({
  calls,
  loading,
  editable,
  busyRef,
  flashRef,
  onOpen,
  onMove,
}: {
  calls: PublicCall[]
  loading: boolean
  editable: boolean
  busyRef: string | null
  flashRef: string | null
  onOpen: (ref: string) => void
  onMove: (call: PublicCall, status: ClientStatus) => void
}) {
  const stats = todayStats(calls)
  const queue = callbackQueue(calls)

  return (
    <div className={s.today}>
      <dl className={s.todayStats}>
        <div className={s.todayStat}>
          <dt>Samtal idag</dt>
          <dd>{loading ? <Skeleton height={30} width={36} /> : stats.today}</dd>
        </div>
        <div className={s.todayStat}>
          <dt>Att ringa upp</dt>
          <dd>{loading ? <Skeleton height={30} width={36} /> : stats.toCall}</dd>
        </div>
        <div className={cx(s.todayStat, stats.urgent > 0 && s.todayStatUrgent)}>
          <dt>Brådskande</dt>
          <dd>{loading ? <Skeleton height={30} width={36} /> : stats.urgent}</dd>
        </div>
      </dl>

      <h2 className={s.todayHeading}>Att ringa upp</h2>

      {loading ? (
        <Skeleton height={140} />
      ) : queue.length === 0 ? (
        <EmptyState icon={<FiCheck aria-hidden="true" size={20} />} title="Allt är uppringt" text="Nya samtal som behöver återkoppling hamnar här." />
      ) : (
        <ol className={s.todayList}>
          {queue.map(call => (
            <TodayItem
              key={call.ref ?? call.startedAt}
              call={call}
              editable={editable}
              busy={busyRef === call.ref}
              flash={flashRef === call.ref}
              onOpen={onOpen}
              onMove={onMove}
            />
          ))}
        </ol>
      )}
    </div>
  )
}

function TodayItem({
  call, editable, busy, flash, onOpen, onMove,
}: {
  call: PublicCall
  editable: boolean
  busy: boolean
  flash: boolean
  onOpen: (ref: string) => void
  onMove: (call: PublicCall, status: ClientStatus) => void
}) {
  const type = caseType(call)
  const number = call.givenNumber ?? call.callbackNumber
  const name = call.callerName ?? 'Namn saknas'

  return (
    <li className={cx(s.todayItem, call.urgent && s.todayItemUrgent, flash && s.todayFlash)} id={call.ref ? `samtal-${call.ref}` : undefined}>
      <div className={s.todayItemHead}>
        <span className={cx(s.todayName, !call.callerName && s.todayNameMissing)}>{name}</span>
        <time className={s.todayTime} dateTime={call.startedAt}>{relativeWhen(call.startedAt)}</time>
      </div>

      <div className={s.todayMeta}>
        <span className={cx(s.badge, type === 'bradskande' ? s.badgeUrgent : s.badgeRequest)}>{CASE_TYPE_LABEL[type]}</span>
        {type === 'bradskande' && call.contactRequest && (
          <span className={cx(s.badge, s.badgeRequest)}>{CASE_TYPE_LABEL[call.contactRequest]}</span>
        )}
      </div>

      <p className={s.todaySummary}>{call.summary}</p>

      <div className={s.todayActions}>
        {number ? (
          <a className={cx(s.btn, s.btnPrimary, s.todayCall)} href={`tel:${number.replace(/[^+\d]/g, '')}`}
            aria-label={`Ring ${name}, ${formatPhone(number)}`}>
            <FiPhone aria-hidden="true" size={16} />
            {formatPhone(number)}
          </a>
        ) : (
          <span className={s.todayNoNumber}>Nummer saknas</span>
        )}
        {editable && call.ref && (
          <>
            <button type="button" className={cx(s.btn, s.btnSecondary)} disabled={busy}
              onClick={() => onMove(call, 'kontaktad')}>
              <FiPhoneCall aria-hidden="true" size={15} /> Ringt upp
            </button>
            <button type="button" className={cx(s.btn, s.btnSecondary)} disabled={busy}
              onClick={() => onMove(call, 'avslutad')}>
              <FiCheck aria-hidden="true" size={15} /> Klar
            </button>
          </>
        )}
        {call.ref && (
          <button type="button" className={s.todayOpen} onClick={() => onOpen(call.ref!)}
            aria-label={`Visa samtalet med ${name}`}>
            Samtalet <FiChevronRight aria-hidden="true" size={15} />
          </button>
        )}
      </div>
    </li>
  )
}
