import { ScaleLoader } from 'react-spinners'

export default function ApiLoader({ label, inline = false }: { label: string; inline?: boolean }) {
  return (
    <span role='status' className={inline ? 'd-inline-flex align-items-center gap-2' : 'd-flex flex-column align-items-center gap-2 py-5 small text-body-secondary'}>
      <span aria-hidden='true' className='d-inline-flex align-items-center'>
        <ScaleLoader color={inline ? 'currentColor' : 'var(--cartify-green)'} height={inline ? 14 : 24} width={3} margin={2} />
      </span>
      <span>{label}…</span>
    </span>
  )
}
