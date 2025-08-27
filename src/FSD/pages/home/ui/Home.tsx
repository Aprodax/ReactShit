type Props = {
    text: string
};

export default function Home({text}: Props) {
    return (
        <div>{text}</div>
    )
}