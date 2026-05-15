import { useState } from "react";
import styles from "./AudienceSelector.module.css";

const ALL_AUDIENCES_VALUE = "__all_audiences__";

interface AudienceTerm {
  readonly id: string;
  readonly name: string;
}

interface AudienceSelectorProps {
  readonly audiences: ReadonlyArray<AudienceTerm>;
  readonly usedAudienceIds: ReadonlySet<string>;
  readonly onCreateVariant: (audienceId: string, audienceName: string, aiPersonalization: boolean) => void;
  readonly onCreateAllVariants: (aiPersonalization: boolean) => void;
  readonly isCreating: boolean;
  readonly disabled?: boolean;
}

export const AudienceSelector = ({
  audiences,
  usedAudienceIds,
  onCreateVariant,
  onCreateAllVariants,
  isCreating,
  disabled = false,
}: AudienceSelectorProps) => {
  const [selectedAudienceId, setSelectedAudienceId] = useState<string>("");
  const [aiPersonalization, setAiPersonalization] = useState(false);

  const availableAudiences = audiences.filter((audience) => !usedAudienceIds.has(audience.id));
  const hasMultipleAvailable = availableAudiences.length > 1;

  const handleCreate = () => {
    if (selectedAudienceId === ALL_AUDIENCES_VALUE) {
      onCreateAllVariants(aiPersonalization);
      setSelectedAudienceId("");
      return;
    }

    const selectedAudience = audiences.find((a) => a.id === selectedAudienceId);
    if (!selectedAudience) {
      return;
    }
    onCreateVariant(selectedAudience.id, selectedAudience.name, aiPersonalization);
    setSelectedAudienceId("");
  };

  const isDisabled = disabled || isCreating || availableAudiences.length === 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Create Variant</h3>
      </div>
      <div className={styles.controls}>
        <select
          className={styles.select}
          value={selectedAudienceId}
          onChange={(e) => setSelectedAudienceId(e.target.value)}
          disabled={isDisabled}
        >
          <option value="">
            {availableAudiences.length === 0 ? "All audiences used" : "Select audience..."}
          </option>
          {hasMultipleAvailable && (
            <option value={ALL_AUDIENCES_VALUE}>All audiences ({availableAudiences.length})</option>
          )}
          {availableAudiences.map((audience) => (
            <option key={audience.id} value={audience.id}>
              {audience.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={styles.createButton}
          onClick={handleCreate}
          disabled={isDisabled || !selectedAudienceId}
        >
          {isCreating ? (
            <>
              <span className={styles.spinner} />
              Creating...
            </>
          ) : (
            "Create Variant"
          )}
        </button>
      </div>
      <label className={`${styles.aiToggle} ${isDisabled ? styles.aiToggleDisabled : ""}`}>
        <input
          type="checkbox"
          className={styles.aiCheckbox}
          checked={aiPersonalization}
          onChange={(e) => setAiPersonalization(e.target.checked)}
          disabled={isDisabled}
        />
        <span className={styles.aiToggleContent}>
          <span className={styles.aiLabel}>
            <span className={styles.aiBadge}>AI</span>
            Enable AI Personalization
          </span>
          <span className={styles.aiDescription}>
            Content will be sent to the AI personalization workflow for automatic enhancement.
          </span>
        </span>
      </label>
      {availableAudiences.length === 0 && audiences.length > 0 && (
        <p className={styles.hint}>All available audiences have been used for variants.</p>
      )}
    </div>
  );
};
