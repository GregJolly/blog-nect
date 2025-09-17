import { notFound } from "next/navigation";
import { prisma } from "../../utils/db";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";


export async function getData(id: string)
{
    const data = await prisma.blogPost.findUnique({
        where: {
            id:id
        }
    })

    if(!data)
    {
        return notFound()
    }

    return data
}

type Params = Promise<{id: string}> 

export default async function IdPage({params}: {params: Params})
{
    const {id} = await params

    const data = await getData(id)

    return (
       <div className="max-w-3xl mx-auto py-8 px-4" >
            <Link className={buttonVariants({variant: "secondary"})}href="/">Back to posts</Link>

            <div className="mb-8 mt-6">
                <h1 className="text-3xl tracking-tight font-bold mb-4 ">{data.title}</h1>
                <div className="flex items-center space-x-4">
                    <p className="font-medium ">{data.authorName}</p>
                    <p className="text-sm text-gray-500">{new Intl.DateTimeFormat('en-US', {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                
                }).format(data.createdAt)}</p>
                </div>

            </div>
            <div className="relative h-[500px] w-full mb-8 cover overflow-hidden rounded-lg ">
                <Image src={data.imageUrl} alt={data.title} fill className="object-cover" priority/> {/* This is how to fix image */}


            </div>
            <Card>
                <CardContent>
                    <p className="text-gray-700">
                        {data.content}
                    </p>
                </CardContent>
            </Card>
       </div>
    )
}