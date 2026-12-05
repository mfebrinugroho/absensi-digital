import StudentQRCode from '@/components/student-qr-code';

interface SchoolClass {
  uuid: string;
  name: string;
  grade: string;
  room: string | null;
}

interface Props {
  schoolClass: SchoolClass;
}

export default function Show({ schoolClass }: Props) {
  return (
    <div className="p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h1 className="text-2xl font-bold">{schoolClass.name}</h1>

          <p className="mt-2 text-slate-500">
            {schoolClass.grade} - {schoolClass.room}
          </p>
        </div>

        <StudentQRCode uuid={schoolClass.uuid} name={schoolClass.name} grade={schoolClass.grade} room={schoolClass.room ?? ''} />
      </div>
    </div>
  );
}
