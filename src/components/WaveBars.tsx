export function WaveBars() {
  const delays = ['0s', '0.2s', '0.4s', '0.15s', '0.3s'];
  return (
    <>
      {delays.map((d, i) => (
        <span
          key={i}
          className="h-2.5 w-[3px] origin-bottom rounded-full bg-ember-300 animate-wave-bar"
          style={{ animationDelay: d }}
        />
      ))}
    </>
  );
}
