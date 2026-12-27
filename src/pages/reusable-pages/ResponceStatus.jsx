import React, { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from "react-icons/fa"

export default function ResponceStatus({ status , message }) {
    const navigate = useNavigate()

    let title = "Success!"
    let color = "text-emerald-500"
    let icon = <FaCheckCircle className="text-7xl text-emerald-500" />
    let description = message || "Your request completed successfully."

    if (status >= 400 && status < 500) {
        title = "Request Failed!"
        color = "text-orange-500"
        icon = <FaExclamationTriangle className="text-7xl text-orange-500" />
        description = message || "Please check your request and try again."
    }

    if (status >= 500 && status < 600) {
        title = "Server Error!"
        color = "text-red-500"
        icon = <FaTimesCircle className="text-7xl text-red-500" />
        description = message || "Something went wrong on the server."
    }

    if (status < 200 || status >= 600) {
        title = "Something Went Wrong!"
        color = "text-purple-500"
        icon = <FaExclamationTriangle className="text-7xl text-purple-500" />
        description = message || "Please try again later."
    }

    useEffect(() => {
        const timer = setTimeout(() => navigate("/"), 2000)
        return () => clearTimeout(timer)
    }, [navigate])

    return (
        <>
            <div className="fixed inset-0 z-50 flex justify-center items-center  px-4">
                <div className="w-full max-w-md flex flex-col items-center text-center p-10">
                    <div className="mb-7">{icon}</div>
                    <h1 className={`text-3xl font-bold ${color} mb-3`}>{title}</h1>
                    <p className="text-zinc-400 text-base leading-7">{description}</p>
                </div>
            </div>
        </>
    )
}