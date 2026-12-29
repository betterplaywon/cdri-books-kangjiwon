import noDataIcon from '@/assets/no-data.png'

export function NoData({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <img src={noDataIcon} alt="" width={80} height={80} />
      <p className="text-caption text-ink-secondary">{message}</p>
    </div>
  )
}
