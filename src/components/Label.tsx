import { LabelHTMLAttributes, ReactNode } from 'react'

// Kita definisikan tipe data khusus untuk Label
interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    value?: string;    // Label bisa menerima prop 'value'
    children?: ReactNode; // Atau bisa menerima konten di tengah tag <Label>...</Label>
}

const Label = ({ className, children, value, ...props }: LabelProps) => (
    <label
        {...props}
        className={`${className} block font-medium text-sm text-gray-700`}>
        {value ? value : children}
    </label>
)

export default Label