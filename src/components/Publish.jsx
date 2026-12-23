import { Link } from "react-router-dom";
import Panel from "./Panel.jsx";

const STEPS = [
  {
    title: "Create a GitHub repository",
    details: [
      "Create a repository for your mod on GitHub.",
      "You are encouraged to add your mod's source files, but you do not need to add any files except the required ModInfo.xml.",
    ],
  },
  {
    title: "Add the spore-mod topic",
    details: [
      "Open your repository home page and click the gear icon next to About.",
      "Add the spore-mod topic and save.",
    ],
  },
  {
    title: "Add ModInfo.xml",
    details: [
      "Add an XML Mod Identity file named ModInfo.xml to the repository.",
      "The file must contain the unique, displayName, and installerSystemVersion attributes.",
      "If there is no description in ModInfo.xml, set one in the repository's About section instead.",
      "Setting isExperimental, requiresGalaxyReset, or causesSaveDataDependency to true will show those warnings on the mod browser.",
    ],
  },
  {
    title: "Publish a .sporemod or .package release",
    details: [
      "Create a GitHub release and attach a single .sporemod or .package file.",
      "Use a unique version tag each time, such as 1.0, 1.1, or v1.0.",
      "A title and description are optional and will not appear in the mod browser; set those in ModInfo.xml or the repository About section.",
      "Upload the file under Attach Binaries at the bottom of the release.",
      "Do not check pre-release, or the download will not appear on the mod browser.",
    ],
  },
];

const EXAMPLE = `<mod
  unique="MyMod"
  displayName="My Mod"
  installerSystemVersion="1.0.1.3"
  description="What your mod does.">
</mod>`;

export default function Publish() {
  return (
    <Panel title="Publish your mod">
      <p className="publish-intro">
        To get your mods to appear on Spore Mod Browser, publish them to GitHub using these steps.
        Once complete, your mod is listed automatically and its information is pulled from ModInfo.xml.
        See the <a href="https://launcherkit.sporecommunity.com/developers/modinfo" target="_blank" rel="noreferrer">full documentation</a> for details.
      </p>

      <div className="pricing-grid publish-grid">
        {STEPS.map((step, index) => (
          <div className="pricing-card" key={step.title}>
            <h3>{index + 1}. {step.title}</h3>
            <ul className="pricing-features">
              {step.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="publish-sample">
        <h3>Example ModInfo.xml</h3>
        <pre>{EXAMPLE}</pre>
      </div>

      <div className="publish-sharing">
        <h3>Sharing links</h3>
        <p>
          Add a search term to the Mod Browser URL to link directly to a mod:
        </p>
        <ul className="publish-links">
          <li>
            Single mod:
            <br />
            <code>https://mods.sporecommunity.com/?search=My+Mod</code>
          </li>
          <li>
            All mods by a GitHub user:
            <br />
            <code>https://mods.sporecommunity.com/?search=user:your-username</code>
          </li>
        </ul>
        <p>
          For example, <Link to="/mods?search=user:emd4600">all mods by emd4600</Link>.
        </p>
      </div>
    </Panel>
  );
}