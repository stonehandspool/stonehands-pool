import { ConfidenceMatchupInfo, MatchupInfo } from '../../constants';
import * as TeamLogos from '../../assets/logos';
import ConfidenceCard from './ConfidenceCard';

type ConfidencePickProps = {
  weekInfo: MatchupInfo[];
  currentChoices: ConfidenceMatchupInfo[];
  isMobileOrTablet: boolean;
  onUpdateConfidenceTeam: (matchupId: string, team: string) => void;
  onUpdateConfidenceValue: (matchupId: string, confidence: number) => void;
  onClearConfidencePicks: () => void;
};

type TeamLogoKey = keyof typeof TeamLogos;

function ConfidencePicks(props: ConfidencePickProps) {
  const {
    weekInfo,
    currentChoices,
    isMobileOrTablet,
    onUpdateConfidenceTeam,
    onUpdateConfidenceValue,
    onClearConfidencePicks,
  } = props;
  const currentTime = new Date();

  const allConfidenceValues = currentChoices.map(choice => choice.confidence);
  const filteredToJustNumbers = allConfidenceValues.filter(val => val !== null);
  const numArray = Array.from({ length: currentChoices.length }, (_, i) => currentChoices.length - i);

  return (
    <div className="container">
      <div className="block">
        <h3 className={`title ${isMobileOrTablet ? null : 'is-3'}`}>Confidence Picks</h3>
        <h4 className={`subtitle ${isMobileOrTablet ? 'is-6' : null}`}>
          Pick a winner for every game and assign points based off how confident you are they will win!{' '}
          {weekInfo.length} is the <b>most</b> confident while 1 is the <b>least</b> confident. If you are right, you
          will get that many points in the confidence pool. <b>{weekInfo.length} = best, 1 = worst!</b>
        </h4>
      </div>
      <div className="block is-flex is-justify-content-right">
        <button className="button is-primary" onClick={onClearConfidencePicks}>
          Reset Confidence Picks
        </button>
      </div>
      {isMobileOrTablet && (
        <div className="block" style={{ position: 'sticky', top: 80, zIndex: 10 }}>
          <div className="notification is-primary">
            <div className="fixed-grid has-8-cols-mobile">
              <div className="grid">
                {numArray.map(num => {
                  const numUsed = filteredToJustNumbers.includes(num);
                  if (numUsed) {
                    const team = currentChoices.find(choice => choice.confidence === num)?.team;
                    const TeamLogo = TeamLogos[team as TeamLogoKey];
                    return (
                      <div key={`conf-pick-value-holder-${num}`} className="cell has-text-centered">
                        <span key={`conf-pick-value-selected-${num}`}>
                          <TeamLogo size={24} />
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div key={`conf-pick-value-holder-${num}`} className="cell has-text-centered">
                      <span key={`conf-pick-value-selected-${num}`}>{num}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="columns is-multiline">
        {weekInfo.map((matchup, index) => {
          const { matchupId, time } = matchup;
          console.log('!!! index', index);
          console.log('!!! matchupInfo', matchup.matchupId, matchup.homeTeam, matchup.awayTeam);
          console.log('!!! currentChoices, ', currentChoices);
          const matchupChoices = currentChoices.find(match => match.matchupId === matchupId)!;
          const selectedNumbers = currentChoices.map(match => match.confidence);
          console.log('!!! priorPicks', matchupChoices.matchupId, matchupChoices.team);
          const { team, confidence } = matchupChoices;
          return (
            <div
              className={`column ${isMobileOrTablet ? 'is-half' : 'is-one-quarter'}`}
              key={`${matchupId}_confidence_tile`}
            >
              <ConfidenceCard
                key={`${matchupId}_confidence`}
                matchupInfo={matchup}
                gameStarted={currentTime > new Date(time)}
                numGames={currentChoices.length}
                selectedNumbers={selectedNumbers}
                priorTeam={team}
                priorConfidence={confidence}
                onUpdateConfidenceTeam={onUpdateConfidenceTeam}
                onUpdateConfidenceValue={onUpdateConfidenceValue}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ConfidencePicks;
