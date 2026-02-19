import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Identity } from "@/schemas/identity";

export function IdentityCanvas({ identity }: { identity: Identity }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            {/* Archetype Card */}
            <Card className="col-span-full md:col-span-1 bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="text-lg">Archetype</CardTitle>
                    <CardDescription>Your professional DNA</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-primary">{identity.archetype}</div>
                    <div className="mt-4 text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Intent:</span> {identity.intent || "Not detected"}
                    </div>
                </CardContent>
            </Card>

            {/* Patterns Card */}
            <Card className="col-span-full md:col-span-2">
                <CardHeader>
                    <CardTitle className="text-lg">Recurring Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-1">
                        {identity.patterns.map((pattern, i) => (
                            <li key={i} className="text-sm">{pattern}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {/* Operating System (Mindset & Communication) */}
            <Card className="col-span-full md:col-span-1">
                <CardHeader>
                    <CardTitle className="text-lg">Operating System</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-sm mb-1 text-indigo-400">Mindset</h4>
                        <p className="text-sm text-muted-foreground">{identity.mindset || "Not detected"}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-sm mb-1 text-pink-400">Communication</h4>
                        <p className="text-sm text-muted-foreground">{identity.communication || "Not detected"}</p>
                    </div>
                </CardContent>
            </Card>

            {/* Skills Analysis */}
            <Card className="col-span-full md:col-span-2">
                <CardHeader>
                    <CardTitle className="text-lg">Skill Profile</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-3">
                    <div>
                        <h4 className="font-semibold mb-2 text-sm text-green-600">Dominant Leverage</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                            {identity.skills.dominant.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 text-sm text-amber-600">Latent Potential</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                            {identity.skills.latent.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 text-sm text-red-600">Strategic Gaps</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                            {identity.skills.gaps.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>
                </CardContent>
            </Card>

            {/* Future Trajectories */}
            <Card className="col-span-full bg-linear-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
                <CardHeader>
                    <CardTitle className="text-lg text-emerald-600">Suggested Career Paths</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-2 md:grid-cols-3">
                        {identity.career_paths?.map((path, i) => (
                            <div key={i} className="bg-background/50 p-3 rounded-md border border-emerald-100 dark:border-emerald-900 text-sm font-medium">
                                {path}
                            </div>
                        )) || <p className="text-sm text-muted-foreground">No specific paths generated.</p>}
                    </div>
                </CardContent>
            </Card>

            {/* Blindspots */}
            <Card className="col-span-full bg-destructive/5 border-destructive/20">
                <CardHeader>
                    <CardTitle className="text-lg text-destructive">Critical Blindspots</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-1">
                        {identity.blindspots.map((b, i) => (
                            <li key={i} className="text-sm text-muted-foreground">{b}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
