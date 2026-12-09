import type { StaticImageData } from "next/image";
import { IMAGE_DATA } from "./image_data";

export type ProjectData = {
    character: string;
    series: string;
    description?: string;
    images: StaticImageData[];
    colorScheme?: {
        borderColor?: string;
        backgroundColor?: string;
        glowColor?: string;
    }
}

export type LegitimacyCheckData = {
    transaction_content: string;
    transaction_format: "rent" | "purchase";
    transaction_date: string;
    transaction_amount: number;
    transaction_currency: string;
    second_party_names: { name: string; role: string, url?: string; }[];
    proof_images: { link: StaticImageData; description?: string; }[];
}

export const PROJECTS: ProjectData[] = [
    {
        character: "Seele (Stygian Nymph)",
        series: "Honkai Impact 3rd",
        images: IMAGE_DATA.seele_stygian_nymph,
        colorScheme: {
            borderColor: "#242424",
            backgroundColor: "#0b0b76",
            glowColor: "#adc5f6"
        }
    },
    {
        character: "Dreamseeker",
        series: "Honkai Impact 3rd",
        images: IMAGE_DATA.dreamseeker,
        colorScheme: {
            borderColor: "#8d394d",
            backgroundColor: "#892c42",
            glowColor: "#ffa1b7"
        }
    },
    {
        character: "Thelema",
        series: "Honkai Impact 3rd",
        images: IMAGE_DATA.thelema,
        colorScheme: {
            borderColor: "#8d394d",
            backgroundColor: "#892c42",
            glowColor: "#ffa1b7"
        }
    },
    {
        character: "Kaoruko Waguri",
        series: "The Fragrant Flower Blooms with Dignity",
        images: IMAGE_DATA.waguri,
        colorScheme: {
            borderColor: "#8d394d",
            backgroundColor: "#892c42",
            glowColor: "#ffa1b7"
        }
    },
    {
        character: "Songque",
        series: "Honkai Impact 3rd",
        images: IMAGE_DATA.songque,
        colorScheme: {
            borderColor: "#9eb70f",
            backgroundColor: "#892c42",
            glowColor: "#f5ff6a"
        }
    }
];

export const LEGITIMACY_CHECKS: LegitimacyCheckData[] = [
    {
        transaction_content: "Songque's wig and styling",
        transaction_format: "purchase",
        transaction_date: "2026-11-06",
        transaction_amount: 98,
        transaction_currency: "SGD",
        second_party_names: [
            {
                name: "cronchywigs",
                role: "wig stylist",
                url: "https://www.instagram.com/cronchywigs/",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit.cronchywigs[0],
                description: "Base wig price confirmation",
            },
            {
                link: IMAGE_DATA.check_legit.cronchywigs[1],
                description: "Base wig payment confirmation (SGD 18, 19 November 2026)",
            },
            {
                link: IMAGE_DATA.check_legit.cronchywigs[2],
                description: "Styling receipt and payment (SGD 80, 6 November 2026)",
            },
            {
                link: IMAGE_DATA.check_legit.cronchywigs[3],
                description: "Styling payment confirmation and progress update",
            },
        ]
    },
    {
        transaction_content: "Kaoruko Waguri's wig styling",
        transaction_format: "purchase",
        transaction_date: "2026-08-20",
        transaction_amount: 95,
        transaction_currency: "SGD",
        second_party_names: [
            {
                name: "cronchywigs",
                role: "wig stylist",
                url: "https://www.instagram.com/cronchywigs/",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit.cronchywigs[4],
                description: "Styling receipt (SGD 95) and deposit payment (SGD 57)",
            },
        ]
    },
    {
        transaction_content: "Thelema's wig styling",
        transaction_format: "purchase",
        transaction_date: "2025-10-18",
        transaction_amount: 114,
        transaction_currency: "SGD",
        second_party_names: [
            {
                name: "cronchywigs",
                role: "wig stylist",
                url: "https://www.instagram.com/cronchywigs/",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit.cronchywigs[5],
                description: "Styling receipt and downpayment request",
            },
            {
                link: IMAGE_DATA.check_legit.cronchywigs[6],
                description: "Payment acknowledgement and collection arrangements",
            },
        ]
    },
    {
        transaction_content: "Rintaro Tsumugi's costume (Hobby Horizon Beyond 2026)",
        transaction_format: "rent",
        transaction_date: "2026-07-16",
        transaction_amount: 370000,
        transaction_currency: "VND",
        second_party_names: [
            {
                name: "Veronica Quinn",
                role: "collaborator",
                url: "https://www.facebook.com/veronica.quinn.465700",
            },
            {
                name: "Thuy Tien",
                role: "costume owner",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][20],
                description: "Conversation with collaborator on Messenger (1)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][21],
                description: "Conversation with collaborator on Messenger (2)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][22],
                description: "Conversation with collaborator on Messenger (3)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][23],
                description: "Conversation with collaborator on Messenger (4)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][24],
                description: "Conversation with collaborator on Messenger (5)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][25],
                description: "Conversation with collaborator on Messenger (6)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][26],
                description: "Conversation with collaborator on Messenger (7)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][1],
                description: "Conversation with costume owner on Zalo (1)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][2],
                description: "Conversation with costume owner on Zalo (2)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][3],
                description: "Conversation with costume owner on Zalo (3)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][4],
                description: "Conversation with costume owner on Zalo (4)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][5],
                description: "Conversation with costume owner on Zalo (5)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][6],
                description: "Conversation with costume owner on Zalo (6)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][7],
                description: "Conversation with costume owner on Zalo (7)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][8],
                description: "Conversation with costume owner on Zalo (8)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][9],
                description: "Conversation with costume owner on Zalo (9)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][10],
                description: "Conversation with costume owner on Zalo (10)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][11],
                description: "Conversation with costume owner on Zalo (11)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][12],
                description: "Conversation with costume owner on Zalo (12)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][13],
                description: "Conversation with costume owner on Zalo (13)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][14],
                description: "Conversation with costume owner on Zalo (14)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][15],
                description: "Conversation with costume owner on Zalo (15)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][16],
                description: "Conversation with costume owner on Zalo (16)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][17],
                description: "Conversation with costume owner on Zalo (17)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][18],
                description: "Conversation with costume owner on Zalo (18)"
            },
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][19],
                description: "Conversation with costume owner on Zalo (19)"
            },
        ]
    },
    {
        transaction_content: "Kaoruko Waguri's wig (Hobby Horizon Beyond 2026)",
        transaction_date: "2026-07-17",
        transaction_amount: 100000,
        transaction_currency: "VND",
        transaction_format: "rent",
        second_party_names: [
            {
                name: "Di Di",
                role: "costume owner",
                url: "https://www.facebook.com/profile.php?id=61573066479565",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit["20260717-hhb26"][0],
                description: "Transaction with costume owner on Messenger"
            }
        ]
    },
    {
        transaction_content: "Contact Lens",
        transaction_date: "2026-07-08",
        transaction_amount: 446000,
        transaction_currency: "VND",
        transaction_format: "purchase",
        second_party_names: [
            {
                name: "Huong Tu",
                role: "lens seller",
                url: "https://www.facebook.com/tixi.bui.7",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit["20260708-lens"][0],
                description: "Transaction with lens seller on Messenger (1)"
            },
            {
                link: IMAGE_DATA.check_legit["20260708-lens"][1],
                description: "Transaction with lens seller on Messenger (2)"
            }
        ]
    },
    {
        transaction_content: "Furina - witch version, Akimitsu 28 June 2026",
        transaction_date: "2026-06-28",
        transaction_amount: 450000,
        transaction_currency: "VND",
        transaction_format: "rent",
        second_party_names: [
            {
                name: "Ngoc Diep Ngg",
                role: "costume owner",
                url: "https://www.facebook.com/ngoc.diep.ngg.2025#",
            }
        ],
        proof_images: [
            {
                link: IMAGE_DATA.check_legit["20260628-aki"][0],
                description: "Conversation with costume owner on Messenger"
            },
            {
                link: IMAGE_DATA.check_legit["20260628-aki"][1],
                description: "Transaction with costume owner on Messenger"
            },
            {
                link: IMAGE_DATA.check_legit["20260628-aki"][2],
                description: "Deposit refund by costume owner on Messenger"
            },

        ]
    },
];