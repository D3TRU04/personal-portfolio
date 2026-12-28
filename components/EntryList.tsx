import Image from 'next/image';
import type { Entry } from '@/data/experience';

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div>
      {entries.map((entry) => (
        <div key={`${entry.company}-${entry.role}`} className="flex items-center mb-6">
          <Image src={entry.logo} alt={`${entry.company} logo`} width={40} height={40} className="mr-4 shrink-0" />
          {/* The date sits under the company on phones and on the right from sm up */}
          <div className="flex-grow sm:flex sm:items-center sm:justify-between sm:gap-4">
            <div>
              <h3 className="font-semibold">{entry.role}</h3>
              <p className="text-secondary">{entry.company}</p>
            </div>
            <p className="text-secondary max-sm:text-xs sm:shrink-0">{entry.date}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
