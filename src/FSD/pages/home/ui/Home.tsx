type Props = {
    text: string
};

export default function MyComponent({text}: Props) {
    return (
        <div>{text}</div>
    )
}