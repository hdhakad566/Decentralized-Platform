import { useState } from 'react'

interface ProfileFormProps {
  profile: {
    name: string;
    experience: string;
    skills: string;
  }
  onSave: (formData: { name: string; experience: string; skills: string }) => void
}

const ProfileForm: React.FC<ProfileFormProps> = ({ profile, onSave }) => {
  const [form, setForm] = useState(profile)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium">Name</label>
        <input name="name" value={form.name} onChange={handleChange}
               className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block font-medium">Experience</label>
        <textarea name="experience" value={form.experience} onChange={handleChange}
                  className="w-full border p-2 rounded h-20" />
      </div>
      <div>
        <label className="block font-medium">Skills (comma separated)</label>
        <input name="skills" value={form.skills} onChange={handleChange}
               className="w-full border p-2 rounded" />
      </div>
      <button type="submit"
              className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
        Save Profile
      </button>
    </form>
  )
}

export default ProfileForm
