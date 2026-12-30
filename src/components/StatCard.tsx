type StatCardProps = {
    title: string
    value: number
    description: string

}

function StatCard({title,value,description}: StatCardProps){
    return(
        <article className="stat-card">
            <p>{title}</p>
            <h2>{value.toString().padStart(2, '0')}</h2>
            <small>{description}</small>
        </article>
    )
}
export default StatCard