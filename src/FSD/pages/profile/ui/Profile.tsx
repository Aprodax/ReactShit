type Props = {
    text: string
};

export default function Profile({text}: Props) {
    return (
        <div>{text}</div>
    )
}