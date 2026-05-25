import CountdownTimer from "./CountdownTimer";

export default function Countdown() {
  return (
    <section className="py-16 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Faltam
        </h2>
        <p className="text-purple-400 mb-8">para o maior festival gospel de Boston</p>
        <CountdownTimer />
      </div>
    </section>
  );
}
