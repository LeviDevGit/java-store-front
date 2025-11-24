import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface QuickActionsCardProps{
    title: string;
    description: string;
    children: React.ReactNode;
}

export function QuickActionsCard({title, description, children}: QuickActionsCardProps){
    return(
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <CardDescription>{description}</CardDescription>
        {children}
      </CardContent>
    </Card>
    )
}