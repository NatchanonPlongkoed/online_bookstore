import { useState } from "react"

const TYPE_TABS = [
  { type: "PERSON",  icon: "👤", label: "บุคคลทั่วไป" },
  { type: "STUDENT", icon: "🎓", label: "นักเรียน/นักศึกษา" },
  { type: "SHOP",    icon: "🏪", label: "ร้านค้า" },
]

function Field({ label, required, className = "", ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>
      <input
        className="px-4 py-3 border-0 border-b-2 border-slate-100 text-sm bg-transparent
          focus:border-indigo-400 transition-all duration-300 placeholder:text-slate-300
          text-slate-700 font-medium"
        {...props}
      />
    </div>
  )
}

function Upload({ label, required, className = "" }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>
      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center
        cursor-pointer hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-300 group">
        <p className="text-xs text-slate-400 group-hover:text-indigo-400 transition-colors">
          คลิกเพื่อแนบไฟล์
        </p>
      </div>
    </div>
  )
}

function Divider({ text }) {
  return (
    <div className="flex items-center gap-3 col-span-2 my-2">
      <div className="flex-1 h-px bg-slate-100" />
      <span className="text-[10px] text-slate-300 tracking-[0.2em] uppercase font-semibold">
        {text}
      </span>
      <div className="flex-1 h-px bg-slate-100" />
    </div>
  )
}

function PasswordField({ label, show, onToggle }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
        {label} <span className="text-indigo-400">*</span>
      </label>
      <div className="relative border-b-2 border-slate-100 focus-within:border-indigo-400 transition-all duration-300">
        <input
          type={show ? "text" : "password"}
          placeholder="อย่างน้อย 8 ตัวอักษร"
          className="w-full px-4 py-3 pr-11 text-sm bg-transparent
            text-slate-700 font-medium placeholder:text-slate-300 border-0"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300
            hover:text-slate-500 transition-colors"
        >
          {show ? "" : ""}
        </button>
      </div>
    </div>
  )
}

export default function Register() {
  const [type, setType] = useState("PERSON")
  const [pw1,  setPw1]  = useState(false)
  const [pw2,  setPw2]  = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8 anim-fadeUp">
          <div className="inline-flex items-center gap-2 bg-indigo-50 rounded-full px-4 py-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block"/>
            <span className="text-xs font-bold tracking-[0.15em] text-indigo-500 uppercase">
              ร้านหนังสือออนไลน์
            </span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800">สมัครสมาชิก</h1>
          <p className="text-sm text-slate-400 mt-1">กรอกข้อมูลให้ครบถ้วนเพื่อเริ่มต้นใช้งาน</p>
        </div>

        <div className="mb-5 anim-fadeUp delay-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-3">
            ประเภทสมาชิก <span className="text-indigo-400">*</span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TYPE_TABS.map(({ type: t, icon, label }) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`py-3.5 px-2 rounded-2xl text-center transition-all duration-300
                  ${type === t
                    ? "bg-indigo-500 shadow-lg shadow-indigo-100 scale-[1.02]"
                    : "bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-sm"}`}
              >
                <span className="text-xl block mb-1">{icon}</span>
                <span className={`text-xs font-bold leading-tight block
                  ${type === t ? "text-white" : "text-slate-500"}`}>
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 shadow-sm border border-slate-100 anim-fadeUp delay-2">
          <div className="grid grid-cols-2 gap-5">
            <Divider text="ข้อมูลทั่วไป" />

            <Field label="ชื่อ"          required placeholder="ชื่อจริง" />
            <Field label="นามสกุล"       required placeholder="นามสกุล" />
            <Field label="อีเมล"         required type="email"
              placeholder="example@email.com" className="col-span-2" />
            <Field label="เบอร์โทรศัพท์" required type="tel" placeholder="0XX-XXX-XXXX" />
            <Field label="วันเกิด"       required type="date" />

            {type === "PERSON" && (
              <Field label="รหัสบัตรประชาชน" required
                placeholder="X-XXXX-XXXXX-XX-X" maxLength={17} className="col-span-2" />
            )}

            {type === "STUDENT" && (<>
              <Field label="ชื่อสถานศึกษา"  required placeholder="ชื่อโรงเรียน/มหาวิทยาลัย" />
              <Field label="รหัสนักศึกษา"   required placeholder="รหัสนักศึกษา" />
              <Field label="วันหมดอายุบัตร" required type="date" />
              <Upload label="แนบรูปบัตรนักศึกษา" required />
            </>)}

            {type === "SHOP" && (<>
              <Field label="ชื่อร้านค้า"         required placeholder="ชื่อร้านค้า" />
              <Field label="เลขทะเบียนนิติบุคคล" required placeholder="เลขทะเบียน 13 หลัก" />
              <Upload label="แนบเอกสารนิติบุคคล" required className="col-span-2" />
            </>)}

            <Divider text="รหัสผ่าน" />

            <PasswordField label="รหัสผ่าน"       show={pw1} onToggle={() => setPw1(!pw1)} />
            <PasswordField label="ยืนยันรหัสผ่าน" show={pw2} onToggle={() => setPw2(!pw2)} />
          </div>

          <button className="w-full mt-7 py-3.5 bg-indigo-500 hover:bg-indigo-600
            active:scale-[0.99] text-white font-bold rounded-2xl text-sm
            tracking-wide transition-all duration-300 shadow-lg shadow-indigo-100">
            สมัครสมาชิก →
          </button>

          <p className="text-center text-xs text-slate-400 mt-4">
            มีบัญชีอยู่แล้ว?{" "}
            <a href="#" className="text-indigo-500 font-bold hover:underline">
              เข้าสู่ระบบ
            </a>
          </p>
        </div>

      </div>
    </div>
  )
}