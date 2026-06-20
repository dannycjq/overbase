import {
  formatParagraph as paragraph,
  formatText as text,
  formatVariable as variable,
} from "$lib/features/format-starters/domain";
import type { FormatStarter } from "../types";
import {
  seededSpreadsheetAttachment,
  spreadsheetCell as cell,
} from "./helpers";

export const formatStarter = {
  slug: "management-consulting-call-intelligence",
  defaultPresentation: {
    title: "Engagement intelligence",
    description:
      "Find follow-on work, delivery risks, and stakeholder shifts from client calls",
  },
  dataSourceIds: ["salesforce", "gong", "calendar", "flowcase", "onedrive"],
  industryTags: ["management-consulting"],
  variables: [
    { id: "client_name", label: "Client name" },
    { id: "engagement_lead", label: "Engagement lead" },
    { id: "partner_name", label: "Partner name" },
    { id: "call_date", label: "Call date" },
    { id: "call_topic", label: "Call topic" },
    { id: "call_signal", label: "Call signal" },
    { id: "call_timestamp", label: "Call timestamp" },
    { id: "source_material", label: "Source material" },
    { id: "follow_on_opportunity", label: "Follow-on opportunity" },
    { id: "delivery_risk", label: "Delivery risk" },
    { id: "risk_owner", label: "Risk owner" },
    { id: "stakeholder_name", label: "Stakeholder name" },
    { id: "stakeholder_priority", label: "Stakeholder priority" },
    { id: "recommended_follow_up", label: "Recommended follow-up" },
    { id: "next_steerco_date", label: "Next steerco date" },
  ],
  sampleEmail: {
    subject: "Northstar follow-on opportunity",
    paragraphs: [
      "Hi Priya,",
      "The Northstar COO raised margin leakage twice on last week's operating model call, and the CFO asked whether the same issue appears in procurement.",
      "This looks like a useful opening for a working-capital diagnostic before the next steerco.",
    ],
  },
  details: {
    paragraphs: [
      "Create an engagement-intelligence brief from client calls, CRM context, proposal history, and upcoming meetings.",
      "The attachment organizes call signals, relevant source material, delivery risks, stakeholder priorities, and recommended partner follow-up.",
    ],
  },
  startingPointSelection: {
    kind: "guided",
    intro:
      "Choose the client signal so the brief focuses on the right partner action.",
    questions: [
      {
        id: "signal_type",
        title: "What did the call surface?",
        helpText: "Use the strongest signal from the client conversation.",
        options: [
          { id: "follow_on", label: "Follow-on work" },
          { id: "risk", label: "Delivery risk" },
          { id: "stakeholder", label: "Stakeholder shift" },
        ],
      },
      {
        id: "follow_up_style",
        title: "What follow-up is needed?",
        helpText: "Choose the action the engagement team should take next.",
        options: [
          { id: "scope", label: "Scope expansion" },
          { id: "mitigation", label: "Mitigation plan" },
          { id: "alignment", label: "Stakeholder alignment" },
        ],
      },
      {
        id: "audience",
        title: "Who should receive it?",
        helpText: "Choose the person who can act on the brief.",
        options: [
          { id: "engagement_lead", label: "Engagement lead" },
          { id: "partner", label: "Partner" },
          { id: "team", label: "Engagement team" },
        ],
      },
    ],
    rules: [
      {
        id: "risk-signal",
        startingPointId: "delivery-risk-brief",
        answers: { signal_type: "risk" },
      },
      {
        id: "mitigation-plan",
        startingPointId: "delivery-risk-brief",
        answers: { follow_up_style: "mitigation" },
      },
      {
        id: "stakeholder-shift",
        startingPointId: "stakeholder-alignment-brief",
        answers: { signal_type: "stakeholder" },
      },
      {
        id: "stakeholder-alignment",
        startingPointId: "stakeholder-alignment-brief",
        answers: { follow_up_style: "alignment" },
      },
      {
        id: "partner-follow-on",
        startingPointId: "follow-on-brief",
        answers: { audience: "partner", follow_up_style: "scope" },
      },
      { id: "default", startingPointId: "follow-on-brief", answers: {} },
    ],
  },
  startingPoints: [
    {
      id: "follow-on-brief",
      label: "Follow-on brief",
      attachmentHelpText:
        "Use this workbook to connect client call evidence to follow-on work, ownership, and the next partner action.",
      emailContent: {
        title: "Follow-on opportunity brief",
        to: ["Partner"],
        cc: ["Engagement lead"],
        attachment: seededSpreadsheetAttachment("Follow-on opportunity brief.xlsx", [
          [
            cell("Client signal"),
            cell("Source material"),
            cell("Follow-on opportunity"),
            cell("Next action"),
          ],
          [
            cell(variable("call_signal")),
            cell(variable("source_material")),
            cell(variable("follow_on_opportunity")),
            cell(variable("recommended_follow_up")),
          ],
          [
            cell("Steerco"),
            cell(variable("next_steerco_date")),
            cell(variable("client_name")),
            cell(variable("partner_name")),
          ],
        ]),
        body: [
          paragraph("follow-on-greeting", [
            text("Hi "),
            variable("partner_name"),
            text(","),
          ]),
          paragraph("follow-on-summary", [
            text("I reviewed the "),
            variable("client_name"),
            text(" call from "),
            variable("call_date"),
            text(" and found this follow-on signal: "),
            variable("call_signal"),
            text("."),
          ]),
          paragraph("follow-on-source", [
            text("The most relevant source material is "),
            variable("source_material"),
            text("."),
          ]),
          paragraph("follow-on-next-step", [
            text("The recommended follow-up is "),
            variable("recommended_follow_up"),
            text(" before "),
            variable("next_steerco_date"),
            text("."),
          ]),
        ],
      },
    },
    {
      id: "delivery-risk-brief",
      label: "Delivery risk brief",
      attachmentHelpText:
        "Use this workbook to organize delivery risks, affected workstreams, owners, and mitigation follow-up from the call.",
      emailContent: {
        title: "Delivery risk brief",
        to: ["Engagement lead"],
        cc: ["Partner"],
        attachment: seededSpreadsheetAttachment("Delivery risk brief.xlsx", [
          [
            cell("Risk signal"),
            cell("Timestamp"),
            cell("Impacted workstream"),
            cell("Source material"),
          ],
          [
            cell(variable("delivery_risk")),
            cell(variable("call_timestamp")),
            cell(variable("call_topic")),
            cell(variable("source_material")),
          ],
          [
            cell("Mitigation"),
            cell(variable("recommended_follow_up")),
            cell(variable("client_name")),
            cell(variable("next_steerco_date")),
          ],
        ]),
        body: [
          paragraph("risk-greeting", [
            text("Hi "),
            variable("engagement_lead"),
            text(","),
          ]),
          paragraph("risk-summary", [
            text("The "),
            variable("client_name"),
            text(" call surfaced this delivery risk: "),
            variable("delivery_risk"),
            text("."),
          ]),
          paragraph("risk-source", [
            text("I included "),
            variable("source_material"),
            text(" so the team can tie the risk back to the client conversation."),
          ]),
          paragraph("risk-owner", [
            variable("risk_owner"),
            text(" should own the follow-up: "),
            variable("recommended_follow_up"),
            text("."),
          ]),
        ],
      },
    },
    {
      id: "stakeholder-alignment-brief",
      label: "Stakeholder alignment brief",
      attachmentHelpText:
        "Use this workbook to review stakeholder priorities, call evidence, and alignment actions before the next steerco.",
      emailContent: {
        title: "Stakeholder alignment brief",
        to: ["Engagement lead"],
        cc: ["Engagement team"],
        attachment: seededSpreadsheetAttachment("Stakeholder alignment brief.xlsx", [
          [
            cell("Stakeholder"),
            cell("Priority"),
            cell("Source material"),
            cell("Follow-up"),
          ],
          [
            cell(variable("stakeholder_name")),
            cell(variable("stakeholder_priority")),
            cell(variable("source_material")),
            cell(variable("recommended_follow_up")),
          ],
          [
            cell("Call"),
            cell(variable("call_date")),
            cell(variable("call_topic")),
            cell(variable("next_steerco_date")),
          ],
        ]),
        body: [
          paragraph("stakeholder-greeting", [
            text("Hi "),
            variable("engagement_lead"),
            text(","),
          ]),
          paragraph("stakeholder-summary", [
            variable("stakeholder_name"),
            text(" came up on the "),
            variable("client_name"),
            text(" call with this priority: "),
            variable("stakeholder_priority"),
            text("."),
          ]),
          paragraph("stakeholder-source", [
            text("The supporting material is "),
            variable("source_material"),
            text("."),
          ]),
          paragraph("stakeholder-next-step", [
            text("The clean follow-up is "),
            variable("recommended_follow_up"),
            text(", ideally before "),
            variable("next_steerco_date"),
            text("."),
          ]),
        ],
      },
    },
  ],
  showInGallery: true,
  sortOrder: 23,
  status: "active",
} satisfies FormatStarter;
