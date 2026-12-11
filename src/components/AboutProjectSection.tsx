import {BookOpen} from 'lucide-react';

const OS_CONCEPTS = [
  {
    number: '01',
    title: 'What Is a Linux Device Driver?',
    body: 'A device driver is a specialized kernel module that acts as a translator between the Linux operating system and a hardware peripheral. It hides hardware register details behind standard file operations so programs can interact with devices uniformly.',
  },
  {
    number: '02',
    title: 'What Is a Character Device?',
    body: 'A character device transfers data sequentially as a stream of bytes, one character at a time, without block buffering. Exposed as special files like /dev/virtual_led, character drivers implement file_operations callbacks such as open(), read(), write(), and release().',
  },
  {
    number: '03',
    title: 'Kernel Space vs. User Space',
    body: 'Modern operating systems isolate memory into User Space (where normal applications run with restricted privileges) and Kernel Space (where the OS core and device drivers run with full hardware access). This separation prevents buggy user apps from crashing the entire system.',
  },
  {
    number: '04',
    title: 'How Applications Communicate with Drivers',
    body: 'Under Linux, "everything is a file." User applications open a device node inside /dev (such as /dev/virtual_led) using a file descriptor, then send control bytes via write() or query status via read(), routed through the Virtual File System (VFS).',
  },
  {
    number: '05',
    title: 'What Are System Calls?',
    body: 'System calls (syscalls) are the controlled entry points that allow user-space programs to request kernel services. Functions like open(), write(), read(), and close() trigger a safe privilege switch into the kernel so the driver can safely copy data with copy_from_user() and copy_to_user().',
  },
  {
    number: '06',
    title: 'Educational Value for Operating Systems',
    body: 'Simulating an LED character driver demonstrates core OS principles—abstraction, privilege separation, VFS dispatch, kernel logging (dmesg), and I/O state management—without requiring physical GPIO boards or risking host kernel instability.',
  },
];

export function AboutProjectSection() {
  return (
    <section
      aria-labelledby="about-project-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 text-emerald-600" aria-hidden="true" />
        <h2
          id="about-project-heading"
          className="font-display text-lg font-semibold tracking-tight text-slate-900"
        >
          About Project
        </h2>
      </div>
      <p className="mt-1 text-sm text-slate-600">
        Core Operating Systems concepts demonstrated in this mini-project
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {OS_CONCEPTS.map((concept) => (
          <article
            key={concept.number}
            className="rounded-lg border border-slate-200 bg-slate-50 p-5"
          >
            <p className="font-mono text-xs font-semibold tabular-nums text-emerald-700">
              {concept.number}
            </p>
            <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
              {concept.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {concept.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
