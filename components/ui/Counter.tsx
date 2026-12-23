/**
 * Static figure.
 *
 * The value is rendered in the first HTML response, so the number is always
 * accurate even when JavaScript or a page animation does not run.
 */
export default function Counter({
  value,
  suffix = "",
  plain: _plain = false,
  className,
}: {
  value: number;
  suffix?: string;
  plain?: boolean;
  className?: string;
}) {
  return (
    <span className={className}>
      {value}
      {suffix}
    </span>
  );
}
